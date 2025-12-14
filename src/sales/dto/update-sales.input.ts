import { Field, Float, InputType, Int } from "@nestjs/graphql";

@InputType()
export class UpdateSaleInput {
    @Field()
    organizationId?: string;

    @Field()
    clientId?: string;

    @Field()
    collaboratorId?: string;

    @Field()
    productId?: string;

    @Field(() => Int)
    quantity?: number;

    @Field(() => Float)
    price?: number;

    @Field(() => Float)
    total?: number;

    @Field()
    paymentMethod?: string;

    @Field()
    paymentStatus?: string;

    @Field()
    paymentDate?: Date;
}