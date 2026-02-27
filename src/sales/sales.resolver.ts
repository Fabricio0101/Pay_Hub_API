import { Args, ID, Mutation, Resolver, Query } from "@nestjs/graphql";
import { UseGuards, ForbiddenException } from "@nestjs/common";
import { Sale } from "./dto/sales.model";
import { SalesService } from "./sales.service";
import { CreateSaleInput } from "./dto/create-sales.input";
import { UpdateSaleInput } from "./dto/update-sales.input";
import { GqlAuthGuard } from "../auth/guards/gql-auth.guard";
import { AdminOrMasterGuard } from "../auth/guards/admin-or-master.guard";
import { OrganizationAccessGuard } from "../auth/guards/organization-access.guard";
import { CurrentUser } from "../auth/decorators/current-user.decorator";
import { UserRole } from "../common/enums/user-role.enum";

@Resolver(() => Sale)
export class SalesResolver {
    constructor(private readonly salesService: SalesService) {}
    
    @Mutation(() => Sale)
    @UseGuards(GqlAuthGuard, OrganizationAccessGuard)
    async createSale(
        @Args('createSaleInput') createSaleInput: CreateSaleInput,
        @Args('organizationId', { type: () => ID }) organizationId: string,
        @CurrentUser() user: any,
    ) {
        if (
            user.role === UserRole.COLLABORATOR &&
            createSaleInput.collaboratorId !== user.userId
        ) {
            throw new ForbiddenException(
                'Você só pode criar vendas associadas a você',
            );
        }
        return this.salesService.createSale(createSaleInput, organizationId);
    }

    @Query(() => [Sale], { name: 'sales' })
    @UseGuards(GqlAuthGuard, OrganizationAccessGuard)
    async findAllSales(
        @Args('organizationId', { type: () => ID }) organizationId: string,
        @CurrentUser() user: any,
    ) {
        if (user.role === UserRole.COLLABORATOR) {
            const sales = await this.salesService.findAllSales(organizationId);
            return sales.filter(sale => sale.collaboratorId === user.userId);
        }
        return this.salesService.findAllSales(organizationId);
    }
    
    @Query(() => Sale, { name: 'sale' })
    @UseGuards(GqlAuthGuard, OrganizationAccessGuard)
    async findOneSale(
        @Args('id', { type: () => ID }) id: string,
        @Args('organizationId', { type: () => ID }) organizationId: string,
        @CurrentUser() user: any,
    ) {
        const sale = await this.salesService.findOneSale(id, organizationId);
        
        if (!sale) {
            throw new ForbiddenException('Venda não encontrada');
        }
        
        if (user.role === UserRole.COLLABORATOR && sale.collaboratorId !== user.userId) {
            throw new ForbiddenException(
                'Você só pode visualizar suas próprias vendas',
            );
        }
        
        return sale;
    }
    
    @Mutation(() => Sale)
    @UseGuards(GqlAuthGuard, OrganizationAccessGuard)
    async updateSale(
        @Args('id', { type: () => ID }) id: string,
        @Args('updateSaleInput') updateSaleInput: UpdateSaleInput,
        @Args('organizationId', { type: () => ID }) organizationId: string,
        @CurrentUser() user: any,
    ) {
        if (user.role === UserRole.COLLABORATOR) {
            const sale = await this.salesService.findOneSale(id, organizationId);
            if (!sale || sale.collaboratorId !== user.userId) {
                throw new ForbiddenException(
                    'Você só pode atualizar suas próprias vendas',
                );
            }
        }
        return this.salesService.updateSale(id, updateSaleInput, organizationId);
    }
    
    @Mutation(() => Boolean)
    @UseGuards(GqlAuthGuard, OrganizationAccessGuard)
    async deleteSale(
        @Args('id', { type: () => ID }) id: string,
        @Args('organizationId', { type: () => ID }) organizationId: string,
        @CurrentUser() user: any,
    ): Promise<boolean> {
        if (user.role === UserRole.COLLABORATOR) {
            const sale = await this.salesService.findOneSale(id, organizationId);
            if (!sale || sale.collaboratorId !== user.userId) {
                throw new ForbiddenException(
                    'Você só pode deletar suas próprias vendas',
                );
            }
        }
        try {
            await this.salesService.deleteSale(id, organizationId);
            return true;
        } catch (error) {
            console.error(error);
            return false;
        }
    }
}