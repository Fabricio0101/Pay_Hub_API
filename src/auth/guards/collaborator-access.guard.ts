import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';
import { UserRole } from '../../common/enums/user-role.enum';

@Injectable()
export class CollaboratorAccessGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const ctx = GqlExecutionContext.create(context);
    const request = ctx.getContext().req;
    const user = request?.user;

    if (!user) {
      throw new UnauthorizedException('Usuário não autenticado');
    }

    if (user.role !== UserRole.COLLABORATOR) {
      // Guard específico para colaborador; outros roles não passam por aqui
      throw new ForbiddenException(
        'Apenas colaboradores podem acessar este recurso',
      );
    }

    return true;
  }
}

