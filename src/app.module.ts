import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { PrismaModule } from './prisma/prisma.module';
import { OrganizationModule } from './organization/organization.module';
import { OrganizationAdminModule } from './organization-admin/organization-admin.module';
import { CollaboratorModule } from './collaborator/collaborator.module';
import { ClientModule } from './client/client.module';
import { AuthModule } from './auth/auth.module';
import { DateTimeScalar } from './common/scalars/date-time.scalar';
import { SupplierModule } from './supplier/supplier.module';
import { SalesModule } from './sales/sales.module';
import { ProductModule } from './product/product.module';
import { CategoryModule } from './category/category.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { MasterModule } from './master/master.module';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver, 
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      sortSchema: true,
      introspection: true,
    }),
    PrismaModule,
    AuthModule,
    OrganizationModule,
    OrganizationAdminModule,
    CollaboratorModule,
    ClientModule,
    SupplierModule,
    SalesModule,
    ProductModule,
    CategoryModule,
    DashboardModule,
    MasterModule,
  ],
  providers: [DateTimeScalar],
})
export class AppModule {}
