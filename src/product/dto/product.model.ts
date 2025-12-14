import { Field, ID, ObjectType } from "@nestjs/graphql";
import { ProductCategory } from "src/category/dto/category.model";
import { Organization } from "src/organization/dto/organization.model";
import { Supplier } from "src/supplier/dto/supplier.model";

@ObjectType()
export class Product {
    @Field(() => ID)
    id: string;

    @Field()
    organizationId: string;

    @Field(() => Organization)
    organization: Organization;

    @Field()
    createdAt: Date;

    @Field()
    updatedAt: Date;

    @Field(() => ProductCategory)
    productCategory: ProductCategory;

    @Field(() => Supplier)
    supplier: Supplier;

    @Field()
    name: string;

    @Field({ nullable: true })
    description?: string;

    @Field()
    price: number;

    @Field()
    productCategoryId: string;

    @Field()
    supplierId: string;
    
}