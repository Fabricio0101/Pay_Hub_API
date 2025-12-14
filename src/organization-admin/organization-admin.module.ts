import { Module } from '@nestjs/common';
import { OrganizationAdminService } from './organization-admin.service';
import { OrganizationAdminResolver } from './organization-admin.resolver';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [OrganizationAdminResolver, OrganizationAdminService],
  exports: [OrganizationAdminService],
})
export class OrganizationAdminModule {}

