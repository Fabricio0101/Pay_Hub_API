import { Args, ID, Mutation, Query, Resolver } from "@nestjs/graphql";
import { UseGuards } from "@nestjs/common";
import { ProductService } from "./product.service";
import { CreateProductInput } from "./dto/create-product.input";
import { Product } from "./dto/product.model";
import { UpdateProductInput } from "./dto/update-product.input";
import { GqlAuthGuard } from "../auth/guards/gql-auth.guard";
import { AdminOrMasterGuard } from "../auth/guards/admin-or-master.guard";
import { OrganizationAccessGuard } from "../auth/guards/organization-access.guard";

@Resolver(() => Product)
export class ProductResolver {
    constructor(private readonly productService: ProductService) {}
    
    @Mutation(() => Product)
    @UseGuards(GqlAuthGuard, AdminOrMasterGuard, OrganizationAccessGuard)
    async createProduct(
        @Args('createProductInput') createProductInput: CreateProductInput,
        @Args('organizationId', { type: () => ID }) organizationId: string,
    ) {
        return this.productService.createProduct(createProductInput, organizationId);
    }

    @Query(() => [Product], { name: 'products' })
    @UseGuards(GqlAuthGuard, AdminOrMasterGuard, OrganizationAccessGuard)
    async findAllProducts(
        @Args('organizationId', { type: () => ID }) organizationId: string,
    ) {
        return this.productService.findAllProducts(organizationId);
    }

    @Query(() => Product, { name: 'product' })
    @UseGuards(GqlAuthGuard, AdminOrMasterGuard, OrganizationAccessGuard)
    async findOneProduct(
        @Args('id', { type: () => ID }) id: string,
        @Args('organizationId', { type: () => ID }) organizationId: string,
    ) {
        return this.productService.findOneProduct(id, organizationId);
    }

    @Mutation(() => Product)
    @UseGuards(GqlAuthGuard, AdminOrMasterGuard, OrganizationAccessGuard)
    async updateProduct(
        @Args('id', { type: () => ID }) id: string,
        @Args('updateProductInput') updateProductInput: UpdateProductInput,
        @Args('organizationId', { type: () => ID }) organizationId: string,
    ) {
        return this.productService.updateProduct(id, updateProductInput, organizationId);
    }

    @Mutation(() => Product)
    @UseGuards(GqlAuthGuard, AdminOrMasterGuard, OrganizationAccessGuard)
    async deleteProduct(
        @Args('id', { type: () => ID }) id: string,
        @Args('organizationId', { type: () => ID }) organizationId: string,
    ) {
        return this.productService.deleteProduct(id, organizationId);
    }
}