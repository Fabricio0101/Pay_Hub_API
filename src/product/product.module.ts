import { PrismaModule } from "src/prisma/prisma.module";
import { Module } from "@nestjs/common";
import { ProductResolver } from "./product.resolver";
import { ProductService } from "./product.service";

@Module({
    imports: [PrismaModule],
    providers: [ProductResolver, ProductService],
    exports: [ProductService],
})
export class ProductModule {}