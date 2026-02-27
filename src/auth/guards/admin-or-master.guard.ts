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
export class AdminOrMasterGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const ctx = GqlExecutionContext.create(context);
    const request = ctx.getContext().req;
    const user = request?.user;

    if (!user) {
      throw new UnauthorizedException('Usuário não autenticado');
    }

    if (
      user.role === UserRole.ADMIN ||
      user.role === UserRole.MASTER
    ) {
      return true;
    }

    throw new ForbiddenException(
      'Apenas administradores ou usuários MASTER podem acessar este recurso',
    );
  }
}

