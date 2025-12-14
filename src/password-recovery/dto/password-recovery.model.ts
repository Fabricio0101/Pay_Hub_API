import { ObjectType, Field, ID } from '@nestjs/graphql';

@ObjectType()
export class PasswordRecovery {
  @Field(() => ID)
  id: string;

  @Field()
  email: string;

  @Field()
  code: string;

  @Field()
  expiresAt: Date;

  @Field()
  used: boolean;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;

  @Field({ nullable: true })
  verifiedAt?: Date;

  @Field({ nullable: true })
  resetToken?: string;
}

