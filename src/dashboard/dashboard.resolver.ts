import { Resolver, Query, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { GqlAuthGuard } from '../auth/guards/gql-auth.guard';
import { AdminOrMasterGuard } from '../auth/guards/admin-or-master.guard';
import { OrganizationAccessGuard } from '../auth/guards/organization-access.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { DashboardService } from './dashboard.service';
import { DashboardStats } from './dto/dashboard-stats.model';
import { SalesHistoryData } from './dto/sales-history-data.model';
import { DashboardPeriod } from './enums/dashboard-period.enum';
import { HistoryGroupBy } from './enums/history-group-by.enum';

@Resolver()
export class DashboardResolver {
  constructor(private readonly dashboardService: DashboardService) {}

  @Query(() => DashboardStats, {
    name: 'dashboardStats',
    description: 'Estatísticas do dashboard para uma organização e período',
  })
  @UseGuards(GqlAuthGuard, AdminOrMasterGuard, OrganizationAccessGuard)
  async dashboardStats(
    @CurrentUser() user: { organizationId: string },
    @Args('organizationId', { type: () => ID }) organizationId: string,
    @Args('period', { type: () => DashboardPeriod }) period: DashboardPeriod,
  ) {
    return this.dashboardService.getDashboardStats(
      organizationId,
      user.organizationId,
      period,
    );
  }

  @Query(() => [SalesHistoryData], {
    name: 'salesHistory',
    description: 'Histórico de vendas agrupado por período',
  })
  @UseGuards(GqlAuthGuard, AdminOrMasterGuard, OrganizationAccessGuard)
  async salesHistory(
    @CurrentUser() user: { organizationId: string },
    @Args('organizationId', { type: () => ID }) organizationId: string,
    @Args('startDate', { type: () => Date }) startDate: Date | string,
    @Args('endDate', { type: () => Date }) endDate: Date | string,
    @Args('groupBy', { type: () => HistoryGroupBy }) groupBy: HistoryGroupBy,
  ) {
    const start = typeof startDate === 'string' ? new Date(startDate) : startDate;
    const end = typeof endDate === 'string' ? new Date(endDate) : endDate;
    return this.dashboardService.getSalesHistory(
      organizationId,
      user.organizationId,
      start,
      end,
      groupBy,
    );
  }
}
