import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards, ForbiddenException } from '@nestjs/common';
import { ClientService } from './client.service';
import { Client } from './dto/client.model';
import { CreateClientInput } from './dto/create-client.input';
import { UpdateClientInput } from './dto/update-client.input';
import { GqlAuthGuard } from '../auth/guards/gql-auth.guard';
import { AdminOrMasterGuard } from '../auth/guards/admin-or-master.guard';
import { OrganizationAccessGuard } from '../auth/guards/organization-access.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { UserRole } from '../common/enums/user-role.enum';

@Resolver(() => Client)
export class ClientResolver {
  constructor(private readonly clientService: ClientService) {}

  @Mutation(() => Client)
  @UseGuards(GqlAuthGuard, OrganizationAccessGuard)
  async createClient(
    @Args('createClientInput') createClientInput: CreateClientInput,
    @CurrentUser() user: any,
  ) {
    if (
      user.role === UserRole.COLLABORATOR &&
      createClientInput.collaboratorId !== user.userId
    ) {
      throw new ForbiddenException(
        'Você só pode criar clientes associados a você',
      );
    }
    return this.clientService.create(createClientInput);
  }

  @Query(() => [Client], { name: 'clients' })
  @UseGuards(GqlAuthGuard, OrganizationAccessGuard)
  async findAll(
    @CurrentUser() user: any,
    @Args('organizationId', { type: () => ID, nullable: true })
    organizationId?: string,
    @Args('collaboratorId', { type: () => ID, nullable: true })
    collaboratorId?: string,
  ) {
    if (user.role === UserRole.COLLABORATOR) {
      return this.clientService.findAll(
        user.organizationId,
        user.userId,
      );
    }
    return this.clientService.findAll(organizationId, collaboratorId);
  }

  @Query(() => Client, { name: 'client' })
  @UseGuards(GqlAuthGuard)
  async findOne(
    @Args('id', { type: () => ID }) id: string,
    @CurrentUser() user: any,
  ) {
    const client = await this.clientService.findOne(id);
    
    if (!client) {
      throw new ForbiddenException('Cliente não encontrado');
    }
    
    if (user.role === UserRole.COLLABORATOR) {
      if (client.collaboratorId !== user.userId) {
        throw new ForbiddenException(
          'Você só pode visualizar seus próprios clientes',
        );
      }
    }
    
    return client;
  }

  @Mutation(() => Client)
  @UseGuards(GqlAuthGuard)
  async updateClient(
    @Args('id', { type: () => ID }) id: string,
    @Args('updateClientInput') updateClientInput: UpdateClientInput,
    @CurrentUser() user: any,
  ) {
    if (user.role === UserRole.COLLABORATOR) {
      const client = await this.clientService.findOne(id);
      if (!client || client.collaboratorId !== user.userId) {
        throw new ForbiddenException(
          'Você só pode atualizar seus próprios clientes',
        );
      }
    }
    return this.clientService.update(id, updateClientInput);
  }

  @Mutation(() => Client)
  @UseGuards(GqlAuthGuard)
  async removeClient(
    @Args('id', { type: () => ID }) id: string,
    @CurrentUser() user: any,
  ) {
    if (user.role === UserRole.COLLABORATOR) {
      const client = await this.clientService.findOne(id);
      if (!client || client.collaboratorId !== user.userId) {
        throw new ForbiddenException(
          'Você só pode remover seus próprios clientes',
        );
      }
    }
    return this.clientService.remove(id);
  }
}

