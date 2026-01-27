import { Field, Float, ObjectType } from '@nestjs/graphql';
import { GrowthTrend } from '../enums/growth-trend.enum';

@ObjectType()
export class RevenueStats {
  @Field(() => Float, { description: 'Receita total (todas as vendas pagas)' })
  total: number;

  @Field(() => Float, { description: 'Receita do período atual' })
  currentPeriod: number;

  @Field(() => Float, { description: 'Receita do período anterior' })
  previousPeriod: number;

  @Field(() => Float, { description: 'Percentual de crescimento entre períodos' })
  growthPercentage: number;

  @Field(() => GrowthTrend, { description: 'Tendência de crescimento' })
  growthTrend: GrowthTrend;
}
