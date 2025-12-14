import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { CollaboratorService } from './collaborator.service';
import { Collaborator } from './dto/collaborator.model';
import { CreateCollaboratorInput } from './dto/create-collaborator.input';
import { UpdateCollaboratorInput } from './dto/update-collaborator.input';

@Resolver(() => Collaborator)
export class CollaboratorResolver {
  constructor(private readonly collaboratorService: CollaboratorService) {}

  @Mutation(() => Collaborator)
  async createCollaborator(
    @Args('createCollaboratorInput')
    createCollaboratorInput: CreateCollaboratorInput,
  ) {
    return this.collaboratorService.create(createCollaboratorInput);
  }

  @Query(() => [Collaborator], { name: 'collaborators' })
  async findAll(
    @Args('organizationId', { type: () => ID, nullable: true })
    organizationId?: string,
  ) {
    return this.collaboratorService.findAll(organizationId);
  }

  @Query(() => Collaborator, { name: 'collaborator' })
  async findOne(@Args('id', { type: () => ID }) id: string) {
    return this.collaboratorService.findOne(id);
  }

  @Mutation(() => Collaborator)
  async updateCollaborator(
    @Args('id', { type: () => ID }) id: string,
    @Args('updateCollaboratorInput')
    updateCollaboratorInput: UpdateCollaboratorInput,
  ) {
    return this.collaboratorService.update(id, updateCollaboratorInput);
  }

  @Mutation(() => Collaborator)
  async removeCollaborator(@Args('id', { type: () => ID }) id: string) {
    return this.collaboratorService.remove(id);
  }
}

