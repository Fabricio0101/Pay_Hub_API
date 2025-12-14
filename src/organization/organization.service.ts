import { Injectable, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrganizationInput } from './dto/create-organization.input';
import { UpdateOrganizationInput } from './dto/update-organization.input';
import { UserRole } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { createOrganizationSchema } from '../common/validation/organization.validation';
import { validateWithZod } from '../common/utils/validation.util';

@Injectable()
export class OrganizationService {
  constructor(private readonly prisma: PrismaService) {}

  async createOrganization(createOrganizationInput: CreateOrganizationInput) {
    // Valida os dados usando Zod
    const validatedData = validateWithZod(
      createOrganizationSchema,
      createOrganizationInput,
    );

    return this.prisma.$transaction(async (tx) => {
      const existingAdmin = await tx.organizationAdmin.findFirst({
        where: { email: validatedData.adminEmail },
      });

      if (existingAdmin) {
        throw new ConflictException(
          'Já existe um administrador cadastrado com este email',
        );
      }

      const organization = await tx.organization.create({
        data: {
          name: validatedData.name,
          address: validatedData.address,
          city: validatedData.city,
          neighborhood: validatedData.neighborhood,
          state: validatedData.state,
          zipCode: validatedData.zipCode,
          OrganizationAdmin: {
            create: {
              fullName: validatedData.adminFullName,
              email: validatedData.adminEmail,
              role: UserRole.ADMIN,
              hashedPassword: await bcrypt.hash(validatedData.adminPassword, 10),
            },
          },
        },
        include: {
          OrganizationAdmin: true,
        },
      });

      return organization;
    });
  }

  async findAllOrganizations() {
    return this.prisma.organization.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOneOrganization(id: string) {
    return this.prisma.organization.findUnique({
      where: { id },
      include: {
        OrganizationAdmin: true,
        Collaborator: true,
        Client: true,
      },
    });
  }

  async updateOrganization(id: string, updateOrganizationInput: UpdateOrganizationInput) {
    return this.prisma.organization.update({
      where: { id },
      data: updateOrganizationInput,
    });
  }

  async removeOrganization(id: string) {
    return this.prisma.organization.delete({
      where: { id },
    });
  }
}

