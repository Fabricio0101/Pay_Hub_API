import { PrismaModule } from "src/prisma/prisma.module";
import { Module } from "@nestjs/common";
import { CategoryResolver } from "./category.resolver";
import { CategoryService } from "./category.service";

@Module({
    imports: [PrismaModule],
    providers: [CategoryResolver, CategoryService],
    exports: [CategoryService],
})
export class CategoryModule {}