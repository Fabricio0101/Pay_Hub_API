import { registerEnumType } from '@nestjs/graphql';

export enum GrowthTrend {
  UP = 'UP',
  DOWN = 'DOWN',
  STABLE = 'STABLE',
}

registerEnumType(GrowthTrend, {
  name: 'GrowthTrend',
  description: 'Tendência de crescimento da métrica',
});
