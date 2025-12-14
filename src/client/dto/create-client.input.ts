import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class CreateClientInput {
  @Field()
  organizationId: string;

  @Field()
  collaboratorId: string;

  @Field()
  fullName: string;

  @Field()
  email: string;

  @Field()
  phone: string;

  @Field({ nullable: true })
  notes?: string;

  @Field({ nullable: true })
  birthDate?: Date;
}

