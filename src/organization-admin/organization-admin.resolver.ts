import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { OrganizationAdminService } from './organization-admin.service';
import { OrganizationAdmin } from './dto/organization-admin.model';
import { CreateOrganizationAdminInput } from './dto/create-organization-admin.input';
import { UpdateOrganizationAdminInput } from './dto/update-organization-admin.input';

@Resolver(() => OrganizationAdmin)
export class OrganizationAdminResolver {
  constructor(
    private readonly organizationAdminService: OrganizationAdminService,
  ) {}

  @Mutation(() => OrganizationAdmin)
  async createOrganizationAdmin(
    @Args('createOrganizationAdminInput')
    createOrganizationAdminInput: CreateOrganizationAdminInput,
  ) {
    return this.organizationAdminService.createOrganizationAdmin(
      createOrganizationAdminInput,
    );
  }

  @Query(() => [OrganizationAdmin], { name: 'organizationAdmins' })
  async findAll(
    @Args('organizationId', { type: () => ID, nullable: true })
    organizationId?: string,
  ) {
    return this.organizationAdminService.findAllOrganizationAdmins(organizationId);
  }

  @Query(() => OrganizationAdmin, { name: 'organizationAdmin' })
  async findOne(@Args('id', { type: () => ID }) id: string) {
    return this.organizationAdminService.findOneOrganizationAdmin(id);
  }

  @Mutation(() => OrganizationAdmin)
  async updateOrganizationAdmin(
    @Args('id', { type: () => ID }) id: string,
    @Args('updateOrganizationAdminInput')
    updateOrganizationAdminInput: UpdateOrganizationAdminInput,
  ) {
    return this.organizationAdminService.updateOrganizationAdmin(
      id,
      updateOrganizationAdminInput,
    );
  }

  @Mutation(() => OrganizationAdmin)
  async removeOrganizationAdmin(@Args('id', { type: () => ID }) id: string) {
    return this.organizationAdminService.removeOrganizationAdmin(id);
  }
}

