import { Field, Float, Int, ObjectType } from '@nestjs/graphql';
import { GrowthTrend } from '../enums/growth-trend.enum';

@ObjectType()
export class SalesStats {
  @Field(() => Int, { description: 'Total de vendas' })
  total: number;

  @Field(() => Int, { description: 'Vendas do período atual' })
  currentPeriod: number;

  @Field(() => Int, { description: 'Vendas do período anterior' })
  previousPeriod: number;

  @Field(() => Float, { description: 'Percentual de crescimento entre períodos' })
  growthPercentage: number;

  @Field(() => GrowthTrend, { description: 'Tendência de crescimento' })
  growthTrend: GrowthTrend;
}
