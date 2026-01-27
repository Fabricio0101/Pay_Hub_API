import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class ProductStats {
  @Field(() => Int, { description: 'Total de produtos' })
  total: number;

  @Field(() => Int, { description: 'Produtos ativos' })
  active: number;

  @Field(() => Int, { description: 'Produtos inativos' })
  inactive: number;
}
