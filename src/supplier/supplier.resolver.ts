import { Args, Resolver, Mutation, ID, Query } from "@nestjs/graphql";
import { Supplier } from "./dto/supplier.model";
import { SupplierService } from "./supplier.service";
import { CreateSupplierInput } from "./dto/create-supplier.input";
import { UpdateSupplierInput } from "./dto/update-supplier.input";

@Resolver(() => Supplier)
export class SupplierResolver {
  constructor(private readonly supplierService: SupplierService) {}

    @Mutation(() => Supplier)
    async createSupplier(
      @Args('createSupplierInput') createSupplierInput: CreateSupplierInput,
      @Args('organizationId', { type: () => ID }) organizationId: string,
    ) {
      return this.supplierService.createSupplier(createSupplierInput, organizationId);
    }

    @Query(() => [Supplier], { name: 'suppliers' })
    async findAll(
      @Args('organizationId', { type: () => ID }) organizationId: string,
    ) {
      return this.supplierService.findAllSuppliers(organizationId);
    }
    
    @Query(() => Supplier, { name: 'supplier' })
    async findOne(
      @Args('id', { type: () => ID }) id: string,
      @Args('organizationId', { type: () => ID }) organizationId: string,
    ) {
      return this.supplierService.findOneSupplier(id, organizationId);
    }
    
    @Mutation(() => Supplier)
    async updateSupplier(
      @Args('id', { type: () => ID }) id: string,
      @Args('updateSupplierInput') updateSupplierInput: UpdateSupplierInput,
      @Args('organizationId', { type: () => ID }) organizationId: string,
    ) {
      return this.supplierService.updateSupplier(id, updateSupplierInput, organizationId);
    }
    
    @Mutation(() => Supplier)
    async deleteSupplier(
      @Args('id', { type: () => ID }) id: string,
      @Args('organizationId', { type: () => ID }) organizationId: string,
    ) {
      return this.supplierService.deleteSupplier(id, organizationId);
    }
  }