import { PrismaService } from "src/prisma/prisma.service";
import { CreateProductInput } from "./dto/create-product.input";
import { Injectable } from "@nestjs/common";
import { UpdateProductInput } from "./dto/update-product.input";

@Injectable()
export class ProductService {
    constructor(private readonly prisma: PrismaService) {}

    async createProduct(createProductInput: CreateProductInput, organizationId: string) {
        return this.prisma.product.create({
            data: {
                ...createProductInput,
                organizationId,
            },
        });
    }

    async findAllProducts(organizationId: string) {
        return this.prisma.product.findMany({
            where: { organizationId: organizationId },
            orderBy: { createdAt: 'desc' },
        });
    }
    
    async findOneProduct(id: string, organizationId: string) {
        return this.prisma.product.findUnique({
            where: { id: id, organizationId: organizationId },
            include: {
                Organization: true,
                ProductCategory: true,
                Supplier: true,
            },
        });
    }

    async updateProduct(id: string, updateProductInput: UpdateProductInput, organizationId: string) {
        return this.prisma.product.update({
            where: { id: id, organizationId: organizationId },
            data: updateProductInput,
        });
    }

    async deleteProduct(id: string, organizationId: string) {
        return this.prisma.product.delete({
            where: { id: id, organizationId: organizationId },
        });
    }
}