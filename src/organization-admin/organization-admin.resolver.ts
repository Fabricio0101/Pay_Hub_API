import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { OrganizationAdminService } from './organization-admin.service';
import { OrganizationAdmin } from './dto/organization-admin.model';
import { CreateOrganizationAdminInput } from './dto/create-organization-admin.input';
import { UpdateOrganizationAdminInput } from './dto/update-organization-admin.input';
import { GqlAuthGuard } from '../auth/guards/gql-auth.guard';
import { AdminOrMasterGuard } from '../auth/guards/admin-or-master.guard';
import { OrganizationAccessGuard } from '../auth/guards/organization-access.guard';

@Resolver(() => OrganizationAdmin)
export class OrganizationAdminResolver {
  constructor(
    private readonly organizationAdminService: OrganizationAdminService,
  ) {}

  @Mutation(() => OrganizationAdmin)
  @UseGuards(GqlAuthGuard, AdminOrMasterGuard, OrganizationAccessGuard)
  async createOrganizationAdmin(
    @Args('createOrganizationAdminInput')
    createOrganizationAdminInput: CreateOrganizationAdminInput,
  ) {
    return this.organizationAdminService.createOrganizationAdmin(
      createOrganizationAdminInput,
    );
  }

  @Query(() => [OrganizationAdmin], { name: 'organizationAdmins' })
  @UseGuards(GqlAuthGuard, AdminOrMasterGuard, OrganizationAccessGuard)
  async findAll(
    @Args('organizationId', { type: () => ID, nullable: true })
    organizationId?: string,
  ) {
    return this.organizationAdminService.findAllOrganizationAdmins(organizationId);
  }

  @Query(() => OrganizationAdmin, { name: 'organizationAdmin' })
  @UseGuards(GqlAuthGuard, AdminOrMasterGuard)
  async findOne(@Args('id', { type: () => ID }) id: string) {
    return this.organizationAdminService.findOneOrganizationAdmin(id);
  }

  @Mutation(() => OrganizationAdmin)
  @UseGuards(GqlAuthGuard, AdminOrMasterGuard)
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
  @UseGuards(GqlAuthGuard, AdminOrMasterGuard)
  async removeOrganizationAdmin(@Args('id', { type: () => ID }) id: string) {
    return this.organizationAdminService.removeOrganizationAdmin(id);
  }
}

