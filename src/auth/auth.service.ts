import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { OrganizationAdminService } from '../organization-admin/organization-admin.service';
import { CollaboratorService } from '../collaborator/collaborator.service';
import { LoginInput } from './dto/login.input';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly organizationAdminService: OrganizationAdminService,
    private readonly collaboratorService: CollaboratorService,
  ) {}

  async login(loginInput: LoginInput) {
    const { email, password, organizationId } = loginInput;

    const admin = await this.organizationAdminService.findByEmailOrganizationAdmin(
      email,
      organizationId,
    );
    
    if (admin) {
      const isPasswordValid = await bcrypt.compare(password, admin.hashedPassword);

      if (!isPasswordValid) {
        throw new UnauthorizedException('Credenciais inválidas');
      }

      const payload = {
        sub: admin.id,
        email: admin.email,
        role: admin.role,
        organizationId: admin.organizationId,
        isCollaborator: false,
      };

      return {
        accessToken: this.jwtService.sign(payload),
        userId: admin.id,
        email: admin.email,
        fullName: admin.fullName,
        role: admin.role,
        organizationId: admin.organizationId,
      };
    }

    const collaborator = await this.collaboratorService.findByEmail(email, organizationId);

    if (!collaborator || !collaborator.hashedPassword) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    const isPasswordValid = await bcrypt.compare(password, collaborator.hashedPassword);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    const payload = {
      sub: collaborator.id,
      email: collaborator.email,
      role: collaborator.role,
      organizationId: collaborator.organizationId,
      isCollaborator: true,
    };

    return {
      accessToken: this.jwtService.sign(payload),
      userId: collaborator.id,
      email: collaborator.email,
      fullName: collaborator.fullName,
      role: collaborator.role,
      organizationId: collaborator.organizationId,
    };
  }

  async validateUser(userId: string) {
    const admin = await this.organizationAdminService.findOneOrganizationAdmin(userId);
    if (admin) return admin;

    const collaborator = await this.collaboratorService.findOne(userId);
    return collaborator;
  }
}

