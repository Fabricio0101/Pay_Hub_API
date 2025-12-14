import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class UpdateClientInput {
  @Field({ nullable: true })
  collaboratorId?: string;

  @Field({ nullable: true })
  fullName?: string;

  @Field({ nullable: true })
  email?: string;

  @Field({ nullable: true })
  phone?: string;

  @Field({ nullable: true })
  notes?: string;

  @Field({ nullable: true })
  birthDate?: Date;
}

