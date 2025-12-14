import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { OrganizationAdminService } from '../organization-admin/organization-admin.service';
import { CollaboratorService } from '../collaborator/collaborator.service';
import { LoginInput } from './dto/login.input';
import { loginSchema } from '../common/validation/login.validation';
import { validateWithZod } from '../common/utils/validation.util';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly organizationAdminService: OrganizationAdminService,
    private readonly collaboratorService: CollaboratorService,
  ) {}

  async login(loginInput: LoginInput) {
    const validatedData = validateWithZod(loginSchema, loginInput);
    const { email, password, organizationId } = validatedData;

    if (organizationId) {
      return this.loginWithOrganization(email, password, organizationId);
    }

    const admins = await this.organizationAdminService.findAllByEmailOrganizationAdmin(email);
    
    const collaborators = await this.collaboratorService.findAllByEmail(email);

    type UserWithType = {
      id: string;
      email: string;
      fullName: string;
      organizationId: string;
      hashedPassword: string;
      type: 'admin' | 'collaborator';
      Organization?: { id: string; name: string };
    };

    const allUsers: UserWithType[] = [
      ...admins.map(admin => ({ 
        ...admin, 
        type: 'admin' as const,
        hashedPassword: admin.hashedPassword,
      })),
      ...collaborators
        .filter(collab => !!collab && !!collab.hashedPassword)
        .map(collab => ({
          ...collab,
          type: 'collaborator' as const,
          hashedPassword: collab.hashedPassword!,
        })),
    ];

    if (allUsers.length === 0) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    const validUsers: UserWithType[] = [];
    for (const user of allUsers) {
      const isValid = await bcrypt.compare(password, user.hashedPassword);
      if (isValid) {
        validUsers.push(user);
      }
    }

    if (validUsers.length === 0) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    if (validUsers.length === 1) {
      return this.createAuthResponse(validUsers[0]);
    }

    throw new BadRequestException({
      message: 'Este email está associado a múltiplas organizações. Por favor, especifique o organizationId.',
      organizations: validUsers.map(user => ({
        id: user.organizationId,
        name: user.Organization?.name || '',
      })),
    });
  }

  private async loginWithOrganization(email: string, password: string, organizationId: string) {
    const admin = await this.organizationAdminService.findByEmailOrganizationAdmin(
      email,
      organizationId,
    );
    
    if (admin) {
      const isPasswordValid = await bcrypt.compare(password, admin.hashedPassword);

      if (!isPasswordValid) {
        throw new UnauthorizedException('Credenciais inválidas');
      }

      return this.createAuthResponse({ ...admin, type: 'admin' });
    }

    const collaborator = await this.collaboratorService.findByEmail(email, organizationId);

    if (!collaborator || !collaborator.hashedPassword) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    const isPasswordValid = await bcrypt.compare(password, collaborator.hashedPassword);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    return this.createAuthResponse({ ...collaborator, type: 'collaborator' });
  }

  private createAuthResponse(user: any) {
    const isCollaborator = user.type === 'collaborator';
    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
      organizationId: user.organizationId,
      isCollaborator,
    };

    return {
      accessToken: this.jwtService.sign(payload),
      userId: user.id,
      email: user.email,
      fullName: user.fullName,
      role: user.role,
      organizationId: user.organizationId,
    };
  }

  async validateUser(userId: string) {
    const admin = await this.organizationAdminService.findOneOrganizationAdmin(userId);
    if (admin) return admin;

    const collaborator = await this.collaboratorService.findOne(userId);
    return collaborator;
  }
}

