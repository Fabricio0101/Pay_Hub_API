import { Module } from '@nestjs/common';
import { CollaboratorService } from './collaborator.service';
import { CollaboratorResolver } from './collaborator.resolver';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [CollaboratorResolver, CollaboratorService],
  exports: [CollaboratorService],
})
export class CollaboratorModule {}

