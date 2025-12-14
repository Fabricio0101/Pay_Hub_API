import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCollaboratorInput } from './dto/create-collaborator.input';
import { UpdateCollaboratorInput } from './dto/update-collaborator.input';
import * as bcrypt from 'bcrypt';

@Injectable()
export class CollaboratorService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createCollaboratorInput: CreateCollaboratorInput) {
    const { password, ...data } = createCollaboratorInput;

    const createData: any = { ...data };

    if (password) {
      createData.hashedPassword = await bcrypt.hash(password, 10);
    }

    return this.prisma.collaborator.create({
      data: createData,
    });
  }

  async findAll(organizationId?: string) {
    return this.prisma.collaborator.findMany({
      where: organizationId ? { organizationId } : undefined,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    return this.prisma.collaborator.findUnique({
      where: { id },
      include: {
        Organization: true,
        Client: true,
      },
    });
  }

  async findByEmail(email: string, organizationId?: string) {
    if (organizationId) {
      return this.prisma.collaborator.findUnique({
        where: {
          email_organizationId: {
            email,
            organizationId,
          },
        },
      });
    }

    return this.prisma.collaborator.findFirst({
      where: { email },
    });
  }

  async findAllByEmail(email: string) {
    return this.prisma.collaborator.findMany({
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

  async update(id: string, updateCollaboratorInput: UpdateCollaboratorInput) {
    const { password, ...data } = updateCollaboratorInput;

    const updateData: any = { ...data };

    if (password) {
      updateData.hashedPassword = await bcrypt.hash(password, 10);
    }

    return this.prisma.collaborator.update({
      where: { id },
      data: updateData,
    });
  }

  async remove(id: string) {
    return this.prisma.collaborator.delete({
      where: { id },
    });
  }
}

