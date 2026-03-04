import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";
import { CreateCategoryInput } from "./dto/create-category.input";
import { UpdateCategoryInput } from "./dto/update-category.input";

@Injectable()
export class CategoryService {
    constructor(private readonly prisma: PrismaService) {}

    async createCategory(createCategoryInput: CreateCategoryInput, organizationId: string) {
        return this.prisma.productCategory.create({
            data: {
                ...createCategoryInput,
                organizationId,
            },
            include: {
                Organization: true,
            },
        });
    }

    async findAllCategories(organizationId: string) {
        return this.prisma.productCategory.findMany({
            where: { organizationId: organizationId },
            orderBy: { createdAt: 'desc' },
            include: {
                Organization: true,
            },
        });
    }

    async findOneCategory(id: string, organizationId: string) {
        return this.prisma.productCategory.findUnique({
            where: { id: id, organizationId: organizationId },
            include: {
                Product: true,
                Organization: true,
            },
        });
    }

    async updateCategory(id: string, updateCategoryInput: UpdateCategoryInput, organizationId: string) {
        return this.prisma.productCategory.update({
            where: { id: id, organizationId: organizationId },
            data: updateCategoryInput,
            include: {
                Product: true,
                Organization: true,
            },
        });
    }

    async deleteCategory(id: string, organizationId: string) {
        return this.prisma.productCategory.delete({
            where: { id: id, organizationId: organizationId },
            include: {
                Product: true,
                Organization: true,
            },
        });
    }

    async addProductToCategory(categoryId: string, productId: string, organizationId: string) {
        return this.prisma.productCategory.update({
            where: { id: categoryId, organizationId: organizationId },
            data: {
                Product: { connect: { id: productId } },
            },
            include: {
                Organization: true,
                Product: true,
            },
        });
    }

    async removeProductFromCategory(categoryId: string, productId: string, organizationId: string) {
        return this.prisma.productCategory.update({
            where: { id: categoryId, organizationId: organizationId },
            data: {
                Product: { disconnect: { id: productId } },
            },
            include: {
                Organization: true,
                Product: true,
            },
        });
    }
}