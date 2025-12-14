import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrganizationAdminInput } from './dto/create-organization-admin.input';
import { UpdateOrganizationAdminInput } from './dto/update-organization-admin.input';
import * as bcrypt from 'bcrypt';
import { createOrganizationAdminSchema } from '../common/validation/organization-admin.validation';
import { validateWithZod } from '../common/utils/validation.util';

@Injectable()
export class OrganizationAdminService {
  constructor(private readonly prisma: PrismaService) {}

  async createOrganizationAdmin(createOrganizationAdminInput: CreateOrganizationAdminInput) {
    const validatedData = validateWithZod(
      createOrganizationAdminSchema,
      createOrganizationAdminInput,
    );

    const organization = await this.prisma.organization.findUnique({
      where: { id: validatedData.organizationId },
    });

    if (!organization) {
      throw new NotFoundException(
        `Organização com ID ${validatedData.organizationId} não encontrada`,
      );
    }

    const existingAdmin = await this.prisma.organizationAdmin.findUnique({
      where: {
        email_organizationId: {
          email: validatedData.email,
          organizationId: validatedData.organizationId,
        },
      },
    });

    if (existingAdmin) {
      throw new ConflictException(
        'Já existe um administrador cadastrado com este email nesta organização',
      );
    }

    const hashedPassword = await bcrypt.hash(validatedData.password, 10);

    const { password, ...data } = validatedData;

    return this.prisma.organizationAdmin.create({
      data: {
        ...data,
        hashedPassword,
      },
    });
  }

  async findAllOrganizationAdmins(organizationId?: string) {
    return this.prisma.organizationAdmin.findMany({
      where: organizationId ? { organizationId } : undefined,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOneOrganizationAdmin(id: string) {
    return this.prisma.organizationAdmin.findUnique({
      where: { id },
      include: {
        Organization: true,
      },
    });
  }

  async findByEmailOrganizationAdmin(email: string, organizationId?: string) {
    if (organizationId) {
      return this.prisma.organizationAdmin.findUnique({
        where: {
          email_organizationId: {
            email,
            organizationId,
          },
        },
      });
    }

    return this.prisma.organizationAdmin.findFirst({
      where: { email },
    });
  }

  async findAllByEmailOrganizationAdmin(email: string) {
    return this.prisma.organizationAdmin.findMany({
      where: { email },
      include: {
        Organization: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
  }

  async updateOrganizationAdmin(id: string, updateOrganizationAdminInput: UpdateOrganizationAdminInput) {
    const { password, ...data } = updateOrganizationAdminInput;

    const updateData: any = { ...data };

    if (password) {
      updateData.hashedPassword = await bcrypt.hash(password, 10);
    }

    return this.prisma.organizationAdmin.update({
      where: { id },
      data: updateData,
    });
  }

  async removeOrganizationAdmin(id: string) {
    return this.prisma.organizationAdmin.delete({
      where: { id },
    });
  }
}

