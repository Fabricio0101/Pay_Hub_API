import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';
import { PrismaService } from '../../prisma/prisma.service';
import { UserRole } from '../../common/enums/user-role.enum';

@Injectable()
export class OrganizationAccessGuard implements CanActivate {
  constructor(private readonly prisma: PrismaService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const ctx = GqlExecutionContext.create(context);
    const request = ctx.getContext().req;
    const user = request?.user;

    if (!user) {
      throw new UnauthorizedException('Usuário não autenticado');
    }

    if (user.role === UserRole.MASTER) {
      return true;
    }

    const args = ctx.getArgs();

    // Tenta obter organizationId diretamente dos argumentos ou dos inputs
    const organizationIdFromArgs: string | undefined =
      args.organizationId ??
      args.createOrganizationAdminInput?.organizationId ??
      args.updateOrganizationAdminInput?.organizationId ??
      args.createCollaboratorInput?.organizationId ??
      args.createClientInput?.organizationId ??
      args.createSaleInput?.organizationId ??
      args.updateSaleInput?.organizationId ??
      args.createProductInput?.organizationId ??
      args.updateProductInput?.organizationId ??
      args.createSupplierInput?.organizationId ??
      args.updateSupplierInput?.organizationId ??
      args.createCategoryInput?.organizationId ??
      args.updateCategoryInput?.organizationId;

    if (organizationIdFromArgs) {
      if (organizationIdFromArgs !== user.organizationId) {
        throw new ForbiddenException(
          'Sem permissão para acessar esta organização',
        );
      }
      return true;
    }

    // Fallback: quando não há organizationId explícito nos argumentos,
    // permitimos e delegamos verificações mais específicas ao service.
    return true;
  }
}

