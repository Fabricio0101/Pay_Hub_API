import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards, ForbiddenException } from '@nestjs/common';
import { OrganizationService } from './organization.service';
import { Organization } from './dto/organization.model';
import { CreateOrganizationInput } from './dto/create-organization.input';
import { UpdateOrganizationInput } from './dto/update-organization.input';
import { GqlAuthGuard } from '../auth/guards/gql-auth.guard';
import { MasterGuard } from '../auth/guards/master.guard';
import { AdminOrMasterGuard } from '../auth/guards/admin-or-master.guard';
import { OrganizationAccessGuard } from '../auth/guards/organization-access.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { UserRole } from '../common/enums/user-role.enum';

@Resolver(() => Organization)
export class OrganizationResolver {
  constructor(private readonly organizationService: OrganizationService) {}

  @Mutation(() => Organization)
  @UseGuards(GqlAuthGuard, MasterGuard)
  async createOrganization(
    @Args('createOrganizationInput') createOrganizationInput: CreateOrganizationInput,
  ) {
    return this.organizationService.createOrganization(createOrganizationInput);
  }

  @Query(() => [Organization], { name: 'organizations' })
  @UseGuards(GqlAuthGuard, MasterGuard)
  async findAll() {
    return this.organizationService.findAllOrganizations();
  }

  @Query(() => Organization, { name: 'organization' })
  @UseGuards(GqlAuthGuard, AdminOrMasterGuard)
  async findOne(
    @Args('id', { type: () => ID }) id: string,
    @CurrentUser() user: any,
  ) {
    const organization = await this.organizationService.findOneOrganization(id);
    
    if (!organization) {
      throw new ForbiddenException('Organização não encontrada');
    }
    
    if (
      user.role !== UserRole.MASTER &&
      organization.id !== user.organizationId
    ) {
      throw new ForbiddenException(
        'Sem permissão para acessar esta organização',
      );
    }
    
    return organization;
  }

  @Mutation(() => Organization)
  @UseGuards(GqlAuthGuard, AdminOrMasterGuard)
  async updateOrganization(
    @Args('id', { type: () => ID }) id: string,
    @Args('updateOrganizationInput') updateOrganizationInput: UpdateOrganizationInput,
    @CurrentUser() user: any,
  ) {
    const organization = await this.organizationService.findOneOrganization(id);
    
    if (!organization) {
      throw new ForbiddenException('Organização não encontrada');
    }
    
    if (
      user.role !== UserRole.MASTER &&
      organization.id !== user.organizationId
    ) {
      throw new ForbiddenException(
        'Sem permissão para atualizar esta organização',
      );
    }
    
    return this.organizationService.updateOrganization(id, updateOrganizationInput);
  }

  @Mutation(() => Organization)
  @UseGuards(GqlAuthGuard, MasterGuard)
  async removeOrganization(@Args('id', { type: () => ID }) id: string) {
    return this.organizationService.removeOrganization(id);
  }
}

