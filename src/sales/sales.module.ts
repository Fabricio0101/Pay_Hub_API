import { SalesResolver } from "./sales.resolver";
import { SalesService } from "./sales.service";
import { PrismaModule } from "../prisma/prisma.module";
import { Module } from "@nestjs/common";

@Module({
    imports: [PrismaModule],
    providers: [SalesResolver, SalesService],
    exports: [SalesService],
})
export class SalesModule {}