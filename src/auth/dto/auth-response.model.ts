import { ObjectType, Field } from '@nestjs/graphql';
import { UserRole } from '../../common/enums/user-role.enum';

@ObjectType()
export class AuthResponse {
  @Field()
  accessToken: string;

  @Field()
  userId: string;

  @Field()
  email: string;

  @Field()
  fullName: string;

  @Field(() => UserRole)
  role: UserRole;

  @Field()
  organizationId: string;

  @Field({ nullable: true })
  isMaster?: boolean;
}

