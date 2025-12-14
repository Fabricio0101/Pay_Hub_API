import { Field, Float, ID, Int, ObjectType } from "@nestjs/graphql";
import { Client } from "src/client/dto/client.model";
import { Collaborator } from "src/collaborator/dto/collaborator.model";
import { Organization } from "src/organization/dto/organization.model";
import { Product } from "src/product/dto/product.model";

@ObjectType()
export class Sale {
    @Field(() => ID)
    id: string;

    @Field()
    organizationId: string;

    @Field(() => Organization)
    organization: Organization;

    @Field()
    clientId: string;

    @Field(() => Client)
    client: Client;

    @Field()
    collaboratorId: string;

    @Field(() => Collaborator)
    collaborator: Collaborator;

    @Field()
    productId: string;

    @Field(() => Product)
    product: Product;

    @Field(() => Int)
    quantity: number;

    @Field(() => Float)
    price: number;

    @Field(() => Float)
    total: number;

    @Field()
    paymentMethod: string;

    @Field()
    paymentStatus: string;

    @Field()
    paymentDate: Date;

    @Field()
    createdAt: Date;

    @Field()
    updatedAt: Date;
}