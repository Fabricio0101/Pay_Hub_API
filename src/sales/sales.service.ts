import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";
import { CreateSaleInput } from "./dto/create-sales.input";
import { UpdateSaleInput } from "./dto/update-sales.input";

@Injectable()
export class SalesService {
    constructor(private readonly prisma: PrismaService) {}

    async createSale(createSaleInput: CreateSaleInput, organizationId: string) {
        return this.prisma.sale.create({
            data: {
                ...createSaleInput,
                organizationId: organizationId,
            },
        });
    }

    async findAllSales(organizationId: string) {
        return this.prisma.sale.findMany({
            where: { organizationId: organizationId },
            orderBy: { createdAt: 'desc' },
        });
    }

    async findOneSale(id: string, organizationId: string) {
        return this.prisma.sale.findUnique({
            where: { id: id, organizationId: organizationId },
            include: {
                Organization: true,
                Client: true,
                Collaborator: true,
                Product: true,
            },
        });
    }

    async updateSale(id: string, updateSaleInput: UpdateSaleInput, organizationId: string) {
        return this.prisma.sale.update({
            where: { id: id, organizationId: organizationId },
            data: updateSaleInput,
            include: {
                Organization: true,
                Client: true,
                Collaborator: true,
                Product: true,
            },
        });
    }

    async deleteSale(id: string, organizationId: string) {
        return this.prisma.sale.delete({
            where: { id: id, organizationId: organizationId },
            include: {
                Organization: true,
                Client: true,
                Collaborator: true,
                Product: true,
            },
        });
    }
}   