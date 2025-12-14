import { Args, ID, Mutation, Query, Resolver } from "@nestjs/graphql";
import { ProductService } from "./product.service";
import { CreateProductInput } from "./dto/create-product.input";
import { Product } from "./dto/product.model";
import { UpdateProductInput } from "./dto/update-product.input";

@Resolver(() => Product)
export class ProductResolver {
    constructor(private readonly productService: ProductService) {}
    
    @Mutation(() => Product)
    async createProduct(
        @Args('createProductInput') createProductInput: CreateProductInput,
        @Args('organizationId', { type: () => ID }) organizationId: string,
    ) {
        return this.productService.createProduct(createProductInput, organizationId);
    }

    @Query(() => [Product], { name: 'products' })
    async findAllProducts(
        @Args('organizationId', { type: () => ID }) organizationId: string,
    ) {
        return this.productService.findAllProducts(organizationId);
    }

    @Query(() => Product, { name: 'product' })
    async findOneProduct(
        @Args('id', { type: () => ID }) id: string,
        @Args('organizationId', { type: () => ID }) organizationId: string,
    ) {
        return this.productService.findOneProduct(id, organizationId);
    }

    @Mutation(() => Product)
    async updateProduct(
        @Args('id', { type: () => ID }) id: string,
        @Args('updateProductInput') updateProductInput: UpdateProductInput,
        @Args('organizationId', { type: () => ID }) organizationId: string,
    ) {
        return this.productService.updateProduct(id, updateProductInput, organizationId);
    }

    @Mutation(() => Product)
    async deleteProduct(
        @Args('id', { type: () => ID }) id: string,
        @Args('organizationId', { type: () => ID }) organizationId: string,
    ) {
        return this.productService.deleteProduct(id, organizationId);
    }
}