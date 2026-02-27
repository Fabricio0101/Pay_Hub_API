import { registerEnumType } from '@nestjs/graphql';

export enum UserRole {
  ADMIN = 'ADMIN',
  COLLABORATOR = 'COLLABORATOR',
  MASTER = 'MASTER',
}

registerEnumType(UserRole, {
  name: 'UserRole',
  description: 'Tipos de usuários do sistema',
});

