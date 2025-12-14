import { InputType, Field } from "@nestjs/graphql";

@InputType()
export class CreateProductInput {
    @Field()
    organizationId: string;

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