import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { OrganizationService } from './organization.service';
import { Organization } from './dto/organization.model';
import { CreateOrganizationInput } from './dto/create-organization.input';
import { UpdateOrganizationInput } from './dto/update-organization.input';

@Resolver(() => Organization)
export class OrganizationResolver {
  constructor(private readonly organizationService: OrganizationService) {}

  @Mutation(() => Organization)
  async createOrganization(
    @Args('createOrganizationInput') createOrganizationInput: CreateOrganizationInput,
  ) {
    return this.organizationService.createOrganization(createOrganizationInput);
  }

  @Query(() => [Organization], { name: 'organizations' })
  async findAll() {
    return this.organizationService.findAllOrganizations();
  }

  @Query(() => Organization, { name: 'organization' })
  async findOne(@Args('id', { type: () => ID }) id: string) {
    return this.organizationService.findOneOrganization(id);
  }

  @Mutation(() => Organization)
  async updateOrganization(
    @Args('id', { type: () => ID }) id: string,
    @Args('updateOrganizationInput') updateOrganizationInput: UpdateOrganizationInput,
  ) {
    return this.organizationService.updateOrganization(id, updateOrganizationInput);
  }

  @Mutation(() => Organization)
  async removeOrganization(@Args('id', { type: () => ID }) id: string) {
    return this.organizationService.removeOrganization(id);
  }
}

