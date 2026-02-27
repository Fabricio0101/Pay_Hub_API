import { Args, Resolver, Mutation, ID, Query } from "@nestjs/graphql";
import { UseGuards } from "@nestjs/common";
import { Supplier } from "./dto/supplier.model";
import { SupplierService } from "./supplier.service";
import { CreateSupplierInput } from "./dto/create-supplier.input";
import { UpdateSupplierInput } from "./dto/update-supplier.input";
import { GqlAuthGuard } from "../auth/guards/gql-auth.guard";
import { AdminOrMasterGuard } from "../auth/guards/admin-or-master.guard";
import { OrganizationAccessGuard } from "../auth/guards/organization-access.guard";

@Resolver(() => Supplier)
export class SupplierResolver {
  constructor(private readonly supplierService: SupplierService) {}

    @Mutation(() => Supplier)
    @UseGuards(GqlAuthGuard, AdminOrMasterGuard, OrganizationAccessGuard)
    async createSupplier(
      @Args('createSupplierInput') createSupplierInput: CreateSupplierInput,
      @Args('organizationId', { type: () => ID }) organizationId: string,
    ) {
      return this.supplierService.createSupplier(createSupplierInput, organizationId);
    }

    @Query(() => [Supplier], { name: 'suppliers' })
    @UseGuards(GqlAuthGuard, AdminOrMasterGuard, OrganizationAccessGuard)
    async findAll(
      @Args('organizationId', { type: () => ID }) organizationId: string,
    ) {
      return this.supplierService.findAllSuppliers(organizationId);
    }
    
    @Query(() => Supplier, { name: 'supplier' })
    @UseGuards(GqlAuthGuard, AdminOrMasterGuard, OrganizationAccessGuard)
    async findOne(
      @Args('id', { type: () => ID }) id: string,
      @Args('organizationId', { type: () => ID }) organizationId: string,
    ) {
      return this.supplierService.findOneSupplier(id, organizationId);
    }
    
    @Mutation(() => Supplier)
    @UseGuards(GqlAuthGuard, AdminOrMasterGuard, OrganizationAccessGuard)
    async updateSupplier(
      @Args('id', { type: () => ID }) id: string,
      @Args('updateSupplierInput') updateSupplierInput: UpdateSupplierInput,
      @Args('organizationId', { type: () => ID }) organizationId: string,
    ) {
      return this.supplierService.updateSupplier(id, updateSupplierInput, organizationId);
    }
    
    @Mutation(() => Supplier)
    @UseGuards(GqlAuthGuard, AdminOrMasterGuard, OrganizationAccessGuard)
    async deleteSupplier(
      @Args('id', { type: () => ID }) id: string,
      @Args('organizationId', { type: () => ID }) organizationId: string,
    ) {
      return this.supplierService.deleteSupplier(id, organizationId);
    }
  }