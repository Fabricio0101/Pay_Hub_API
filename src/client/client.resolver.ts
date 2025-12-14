import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { ClientService } from './client.service';
import { Client } from './dto/client.model';
import { CreateClientInput } from './dto/create-client.input';
import { UpdateClientInput } from './dto/update-client.input';

@Resolver(() => Client)
export class ClientResolver {
  constructor(private readonly clientService: ClientService) {}

  @Mutation(() => Client)
  async createClient(
    @Args('createClientInput') createClientInput: CreateClientInput,
  ) {
    return this.clientService.create(createClientInput);
  }

  @Query(() => [Client], { name: 'clients' })
  async findAll(
    @Args('organizationId', { type: () => ID, nullable: true })
    organizationId?: string,
    @Args('collaboratorId', { type: () => ID, nullable: true })
    collaboratorId?: string,
  ) {
    return this.clientService.findAll(organizationId, collaboratorId);
  }

  @Query(() => Client, { name: 'client' })
  async findOne(@Args('id', { type: () => ID }) id: string) {
    return this.clientService.findOne(id);
  }

  @Mutation(() => Client)
  async updateClient(
    @Args('id', { type: () => ID }) id: string,
    @Args('updateClientInput') updateClientInput: UpdateClientInput,
  ) {
    return this.clientService.update(id, updateClientInput);
  }

  @Mutation(() => Client)
  async removeClient(@Args('id', { type: () => ID }) id: string) {
    return this.clientService.remove(id);
  }
}

