import { InputType, Field } from '@nestjs/graphql';
import { UserRole } from '../../common/enums/user-role.enum';

@InputType()
export class UpdateOrganizationAdminInput {
  @Field({ nullable: true })
  fullName?: string;

  @Field({ nullable: true })
  email?: string;

  @Field({ nullable: true })
  password?: string;

  @Field(() => UserRole, { nullable: true })
  role?: UserRole;

  @Field({ nullable: true })
  address?: string;

  @Field({ nullable: true })
  neighborhood?: string;

  @Field({ nullable: true })
  phone?: string;

  @Field({ nullable: true })
  zipCode?: string;
}

