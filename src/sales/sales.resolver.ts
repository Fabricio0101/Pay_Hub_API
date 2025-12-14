import { Args, ID, Mutation, Resolver, Query } from "@nestjs/graphql";
import { Sale } from "./dto/sales.model";
import { SalesService } from "./sales.service";
import { CreateSaleInput } from "./dto/create-sales.input";
import { UpdateSaleInput } from "./dto/update-sales.input";

@Resolver(() => Sale)
export class SalesResolver {
    constructor(private readonly salesService: SalesService) {}
    
    @Mutation(() => Sale)
    async createSale(
        @Args('createSaleInput') createSaleInput: CreateSaleInput,
        @Args('organizationId', { type: () => ID }) organizationId: string,
    ) {
        return this.salesService.createSale(createSaleInput, organizationId);
    }

    @Query(() => [Sale], { name: 'sales' })
    async findAllSales(
        @Args('organizationId', { type: () => ID }) organizationId: string,
    ) {
        return this.salesService.findAllSales(organizationId);
    }
    
    @Query(() => Sale, { name: 'sale' })
    async findOneSale(
        @Args('id', { type: () => ID }) id: string,
        @Args('organizationId', { type: () => ID }) organizationId: string,
    ) {
        return this.salesService.findOneSale(id, organizationId);
    }
    
    @Mutation(() => Sale)
    async updateSale(
        @Args('id', { type: () => ID }) id: string,
        @Args('updateSaleInput') updateSaleInput: UpdateSaleInput,
        @Args('organizationId', { type: () => ID }) organizationId: string,
    ) {
        return this.salesService.updateSale(id, updateSaleInput, organizationId);
    }
    
    @Mutation(() => Boolean)
    async deleteSale(
        @Args('id', { type: () => ID }) id: string,
        @Args('organizationId', { type: () => ID }) organizationId: string,
    ): Promise<boolean> {
        try {
            await this.salesService.deleteSale(id, organizationId);
            return true;
        } catch (error) {
            console.error(error);
            return false;
        }
    }
}