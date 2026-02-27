import { Resolver, Query } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { GqlAuthGuard } from '../auth/guards/gql-auth.guard';
import { MasterGuard } from '../auth/guards/master.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { MasterService } from './master.service';
import { Organization } from '../organization/dto/organization.model';

@Resolver()
export class MasterResolver {
  constructor(private readonly masterService: MasterService) {}

  @Query(() => [Organization], {
    name: 'allOrganizations',
    description: 'Lista todas as organizações (apenas Master)',
  })
  @UseGuards(GqlAuthGuard, MasterGuard)
  async getAllOrganizations() {
    return this.masterService.getAllOrganizations();
  }
}
