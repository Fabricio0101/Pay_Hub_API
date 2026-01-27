import { Field, Float, Int, ObjectType } from '@nestjs/graphql';
import { GrowthTrend } from '../enums/growth-trend.enum';

@ObjectType()
export class ClientStats {
  @Field(() => Int, { description: 'Total de clientes' })
  total: number;

  @Field(() => Int, { description: 'Clientes do período atual' })
  currentPeriod: number;

  @Field(() => Int, { description: 'Clientes do período anterior' })
  previousPeriod: number;

  @Field(() => Float, { description: 'Percentual de crescimento entre períodos' })
  growthPercentage: number;

  @Field(() => GrowthTrend, { description: 'Tendência de crescimento' })
  growthTrend: GrowthTrend;
}
