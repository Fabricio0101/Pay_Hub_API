import { registerEnumType } from '@nestjs/graphql';

export enum HistoryGroupBy {
  DAY = 'DAY',
  WEEK = 'WEEK',
  MONTH = 'MONTH',
}

registerEnumType(HistoryGroupBy, {
  name: 'HistoryGroupBy',
  description: 'Agrupamento do histórico de vendas',
});
