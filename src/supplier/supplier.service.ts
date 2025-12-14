import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";
import { CreateSupplierInput } from "./dto/create-supplier.input";
import { UpdateSupplierInput } from "./dto/update-supplier.input";

@Injectable()
export class SupplierService {
  constructor(private readonly prisma: PrismaService) {}

  async createSupplier(createSupplierInput: CreateSupplierInput, organizationId: string) {
    return this.prisma.supplier.create({
      data: {
        ...createSupplierInput,
        organizationId: organizationId,
      },
    });
  }

  async findAllSuppliers(organizationId: string) {
    return this.prisma.supplier.findMany({
      where: {
        organizationId: organizationId,
      },
      orderBy: { createdAt: 'desc' },
    });
  }


    async findOneSupplier(id: string, organizationId: string) {
    return this.prisma.supplier.findUnique({
        where: {
        id: id,
        organizationId: organizationId,
        },
        include: {
          Organization: true,
          Product: true,
        },
    });
}

  async updateSupplier(id: string, updateSupplierInput: UpdateSupplierInput, organizationId: string) {
    return this.prisma.supplier.update({
      where: {
        id: id,
        organizationId: organizationId,
      },
      data: updateSupplierInput,
    });
  }

  async deleteSupplier(id: string, organizationId: string) {
    return this.prisma.supplier.delete({
      where: {
        id: id,
        organizationId: organizationId,
      },
    });
  }

}