import { registerEnumType } from '@nestjs/graphql';

export enum DashboardPeriod {
  TODAY = 'TODAY',
  WEEK = 'WEEK',
  MONTH = 'MONTH',
  QUARTER = 'QUARTER',
  YEAR = 'YEAR',
  ALL_TIME = 'ALL_TIME',
}

registerEnumType(DashboardPeriod, {
  name: 'DashboardPeriod',
  description: 'Período do dashboard para agregação de métricas',
});
