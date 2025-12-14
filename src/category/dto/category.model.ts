import { Field, ID, ObjectType } from "@nestjs/graphql";
import { Organization } from "src/organization/dto/organization.model";
import { Product } from "src/product/dto/product.model";

@ObjectType()
export class ProductCategory {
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

    @Field()
    name: string;

    @Field({ nullable: true })
    description?: string;

    @Field(() => [Product], { nullable: true })
    products?: Product[];
}