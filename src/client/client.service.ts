import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateClientInput } from './dto/create-client.input';
import { UpdateClientInput } from './dto/update-client.input';

@Injectable()
export class ClientService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createClientInput: CreateClientInput) {
    return this.prisma.client.create({
      data: createClientInput,
    });
  }

  async findAll(organizationId?: string, collaboratorId?: string) {
    return this.prisma.client.findMany({
      where: {
        ...(organizationId && { organizationId }),
        ...(collaboratorId && { collaboratorId }),
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    return this.prisma.client.findUnique({
      where: { id },
      include: {
        Organization: true,
        Collaborator: true,
      },
    });
  }

  async update(id: string, updateClientInput: UpdateClientInput) {
    return this.prisma.client.update({
      where: { id },
      data: updateClientInput,
    });
  }

  async remove(id: string) {
    return this.prisma.client.delete({
      where: { id },
    });
  }
}

