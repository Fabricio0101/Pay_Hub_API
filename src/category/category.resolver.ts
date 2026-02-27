import { Args, ID, Mutation, Query, Resolver } from "@nestjs/graphql";
import { UseGuards } from "@nestjs/common";
import { ProductCategory } from "./dto/category.model";
import { CreateCategoryInput } from "./dto/create-category.input";
import { CategoryService } from "./category.service";
import { UpdateCategoryInput } from "./dto/update-category.input";
import { GqlAuthGuard } from "../auth/guards/gql-auth.guard";
import { AdminOrMasterGuard } from "../auth/guards/admin-or-master.guard";
import { OrganizationAccessGuard } from "../auth/guards/organization-access.guard";

@Resolver(() => ProductCategory)
export class CategoryResolver {
    constructor(private readonly categoryService: CategoryService) {}

    @Mutation(() => ProductCategory)
    @UseGuards(GqlAuthGuard, AdminOrMasterGuard, OrganizationAccessGuard)
    async createCategory(
        @Args('createCategoryInput') createCategoryInput: CreateCategoryInput,
        @Args('organizationId', { type: () => ID }) organizationId: string,
    ) {
        return this.categoryService.createCategory(createCategoryInput, organizationId);
    }

    @Query(() => [ProductCategory], { name: 'categories' })
    @UseGuards(GqlAuthGuard, AdminOrMasterGuard, OrganizationAccessGuard)
    async findAllCategories(
        @Args('organizationId', { type: () => ID }) organizationId: string,
    ) {
        return this.categoryService.findAllCategories(organizationId);
    }

    @Query(() => ProductCategory, { name: 'category' })
    @UseGuards(GqlAuthGuard, AdminOrMasterGuard, OrganizationAccessGuard)
    async findOneCategory(
        @Args('id', { type: () => ID }) id: string,
        @Args('organizationId', { type: () => ID }) organizationId: string,
    ) {
        return this.categoryService.findOneCategory(id, organizationId);
    }
    
    @Mutation(() => ProductCategory)
    @UseGuards(GqlAuthGuard, AdminOrMasterGuard, OrganizationAccessGuard)
    async updateCategory(
        @Args('id', { type: () => ID }) id: string,
        @Args('updateCategoryInput') updateCategoryInput: UpdateCategoryInput,
        @Args('organizationId', { type: () => ID }) organizationId: string,
    ) {
        return this.categoryService.updateCategory(id, updateCategoryInput, organizationId);
    }
    
    @Mutation(() => Boolean)
    @UseGuards(GqlAuthGuard, AdminOrMasterGuard, OrganizationAccessGuard)
    async deleteCategory(
        @Args('id', { type: () => ID }) id: string,
        @Args('organizationId', { type: () => ID }) organizationId: string,
    ): Promise<boolean> {
        try {
            await this.categoryService.deleteCategory(id, organizationId);
            return true;
        } catch (error) {
            console.error(error);
            return false;
        }
    }

    @Mutation(() => ProductCategory)
    @UseGuards(GqlAuthGuard, AdminOrMasterGuard, OrganizationAccessGuard)
    async addProductToCategory(
        @Args('categoryId', { type: () => ID }) categoryId: string,
        @Args('productId', { type: () => ID }) productId: string,
        @Args('organizationId', { type: () => ID }) organizationId: string,
    ) {
        return this.categoryService.addProductToCategory(categoryId, productId, organizationId);
    }

    @Mutation(() => ProductCategory)
    @UseGuards(GqlAuthGuard, AdminOrMasterGuard, OrganizationAccessGuard)
    async removeProductFromCategory(
        @Args('categoryId', { type: () => ID }) categoryId: string,
        @Args('productId', { type: () => ID }) productId: string,
        @Args('organizationId', { type: () => ID }) organizationId: string,
    ) {
        return this.categoryService.removeProductFromCategory(categoryId, productId, organizationId);
    }
}