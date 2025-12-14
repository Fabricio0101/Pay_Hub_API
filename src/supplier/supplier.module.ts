import { SupplierResolver } from "./supplier.resolver";
import { SupplierService } from "./supplier.service";
import { PrismaModule } from "../prisma/prisma.module";
import { Module } from "@nestjs/common";

@Module({
  imports: [PrismaModule],
  providers: [SupplierResolver, SupplierService],
  exports: [SupplierService],
})
export class SupplierModule {}