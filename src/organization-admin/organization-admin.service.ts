import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrganizationAdminInput } from './dto/create-organization-admin.input';
import { UpdateOrganizationAdminInput } from './dto/update-organization-admin.input';
import * as bcrypt from 'bcrypt';

@Injectable()
export class OrganizationAdminService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createOrganizationAdminInput: CreateOrganizationAdminInput) {
    const hashedPassword = await bcrypt.hash(
      createOrganizationAdminInput.password,
      10,
    );

    const { password, ...data } = createOrganizationAdminInput;

    return this.prisma.organizationAdmin.create({
      data: {
        ...data,
        hashedPassword,
      },
    });
  }

  async findAll(organizationId?: string) {
    return this.prisma.organizationAdmin.findMany({
      where: organizationId ? { organizationId } : undefined,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    return this.prisma.organizationAdmin.findUnique({
      where: { id },
      include: {
        Organization: true,
      },
    });
  }

  async findByEmail(email: string, organizationId: string) {
    return this.prisma.organizationAdmin.findUnique({
      where: {
        email_organizationId: {
          email,
          organizationId,
        },
      },
    });
  }

  async update(id: string, updateOrganizationAdminInput: UpdateOrganizationAdminInput) {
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

  async remove(id: string) {
    return this.prisma.organizationAdmin.delete({
      where: { id },
    });
  }
}

