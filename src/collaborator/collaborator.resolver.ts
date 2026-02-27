import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { CollaboratorService } from './collaborator.service';
import { Collaborator } from './dto/collaborator.model';
import { CreateCollaboratorInput } from './dto/create-collaborator.input';
import { UpdateCollaboratorInput } from './dto/update-collaborator.input';
import { GqlAuthGuard } from '../auth/guards/gql-auth.guard';
import { AdminOrMasterGuard } from '../auth/guards/admin-or-master.guard';
import { OrganizationAccessGuard } from '../auth/guards/organization-access.guard';

@Resolver(() => Collaborator)
export class CollaboratorResolver {
  constructor(private readonly collaboratorService: CollaboratorService) {}

  @Mutation(() => Collaborator)
  @UseGuards(GqlAuthGuard, AdminOrMasterGuard, OrganizationAccessGuard)
  async createCollaborator(
    @Args('createCollaboratorInput')
    createCollaboratorInput: CreateCollaboratorInput,
  ) {
    return this.collaboratorService.create(createCollaboratorInput);
  }

  @Query(() => [Collaborator], { name: 'collaborators' })
  @UseGuards(GqlAuthGuard, AdminOrMasterGuard, OrganizationAccessGuard)
  async findAll(
    @Args('organizationId', { type: () => ID, nullable: true })
    organizationId?: string,
  ) {
    return this.collaboratorService.findAll(organizationId);
  }

  @Query(() => Collaborator, { name: 'collaborator' })
  @UseGuards(GqlAuthGuard, AdminOrMasterGuard)
  async findOne(@Args('id', { type: () => ID }) id: string) {
    return this.collaboratorService.findOne(id);
  }

  @Mutation(() => Collaborator)
  @UseGuards(GqlAuthGuard, AdminOrMasterGuard)
  async updateCollaborator(
    @Args('id', { type: () => ID }) id: string,
    @Args('updateCollaboratorInput')
    updateCollaboratorInput: UpdateCollaboratorInput,
  ) {
    return this.collaboratorService.update(id, updateCollaboratorInput);
  }

  @Mutation(() => Collaborator)
  @UseGuards(GqlAuthGuard, AdminOrMasterGuard)
  async removeCollaborator(@Args('id', { type: () => ID }) id: string) {
    return this.collaboratorService.remove(id);
  }
}

