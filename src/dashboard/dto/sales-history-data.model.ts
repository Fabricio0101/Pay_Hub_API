import { Field, Float, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class SalesHistoryData {
  @Field(() => Date, { description: 'Data do período (início do agrupamento)' })
  date: Date;

  @Field(() => Float, { description: 'Receita (soma de total onde paymentStatus = PAID)' })
  revenue: number;

  @Field(() => Int, { description: 'Quantidade de vendas' })
  salesCount: number;

  @Field(() => Int, { description: 'Quantidade de clientes únicos' })
  clientsCount: number;
}
