import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import { UserRole } from '../common/enums/user-role.enum';

@Injectable()
export class MasterService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async getAllOrganizations() {
    return this.prisma.organization.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        OrganizationAdmin: {
          select: {
            id: true,
            fullName: true,
            email: true,
          },
        },
      },
    });
  }

  async switchToOrganization(
    masterUserId: string,
    masterEmail: string,
    organizationId: string,
  ) {
    const organization = await this.prisma.organization.findUnique({
      where: { id: organizationId },
    });

    if (!organization) {
      throw new NotFoundException('Organização não encontrada');
    }

    // Busca o usuário Master para obter o fullName
    const masterAdmin = await this.prisma.organizationAdmin.findUnique({
      where: { id: masterUserId },
    });

    const masterCollaborator = masterAdmin
      ? null
      : await this.prisma.collaborator.findUnique({
          where: { id: masterUserId },
        });

    const masterUser = masterAdmin || masterCollaborator;

    if (!masterUser) {
      throw new NotFoundException('Usuário Master não encontrado');
    }

    const payload = {
      sub: masterUserId,
      email: masterEmail,
      role: UserRole.MASTER,
      organizationId: organizationId,
      isCollaborator: false,
      isMaster: true,
    };

    return {
      accessToken: this.jwtService.sign(payload),
      userId: masterUserId,
      email: masterEmail,
      fullName: masterUser.fullName,
      role: UserRole.MASTER,
      organizationId: organizationId,
      isMaster: true,
    };
  }
}
