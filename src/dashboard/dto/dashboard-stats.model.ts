import { Field, ObjectType } from '@nestjs/graphql';
import { ClientStats } from './client-stats.model';
import { ProductStats } from './product-stats.model';
import { RevenueStats } from './revenue-stats.model';
import { SalesStats } from './sales-stats.model';

@ObjectType()
export class DashboardStats {
  @Field(() => RevenueStats, { description: 'Métricas de receita' })
  revenue: RevenueStats;

  @Field(() => SalesStats, { description: 'Métricas de vendas' })
  sales: SalesStats;

  @Field(() => ClientStats, { description: 'Métricas de clientes' })
  clients: ClientStats;

  @Field(() => ProductStats, { description: 'Métricas de produtos' })
  products: ProductStats;
}
