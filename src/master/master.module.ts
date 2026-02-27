import { Module } from '@nestjs/common';
import { MasterService } from './master.service';
import { MasterResolver } from './master.resolver';
import { PrismaModule } from '../prisma/prisma.module';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [PrismaModule, JwtModule],
  providers: [MasterService, MasterResolver],
  exports: [MasterService],
})
export class MasterModule {}
