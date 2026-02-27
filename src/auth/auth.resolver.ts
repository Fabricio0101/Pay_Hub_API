import { Resolver, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthResponse } from './dto/auth-response.model';
import { LoginInput } from './dto/login.input';
import { GqlAuthGuard } from './guards/gql-auth.guard';
import { MasterGuard } from './guards/master.guard';
import { CurrentUser } from './decorators/current-user.decorator';
import { MasterService } from '../master/master.service';

@Resolver()
export class AuthResolver {
  constructor(
    private readonly authService: AuthService,
    private readonly masterService: MasterService,
  ) {}

  @Mutation(() => AuthResponse)
  async login(@Args('loginInput') loginInput: LoginInput) {
    return this.authService.login(loginInput);
  }

  @Mutation(() => AuthResponse, {
    description: 'Troca o contexto para outra organização (apenas Master)',
  })
  @UseGuards(GqlAuthGuard, MasterGuard)
  async switchOrganization(
    @CurrentUser() user: any,
    @Args('organizationId', { type: () => ID }) organizationId: string,
  ) {
    return this.masterService.switchToOrganization(
      user.userId,
      user.email,
      organizationId,
    );
  }
}

