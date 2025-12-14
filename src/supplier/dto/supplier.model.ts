import { Field, ID, ObjectType } from "@nestjs/graphql";
import { Organization } from "src/organization/dto/organization.model";
import { Product } from "src/product/dto/product.model";

@ObjectType()
export class Supplier {
  @Field(() => ID)
  id: string;

  @Field()
  organizationId: string;

  @Field(() => Organization)
  organization: Organization;

  @Field()
  name: string;

  @Field({ nullable: true })
  description?: string;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;

  @Field(() => [Product], { nullable: true })
  products?: Product[];
}