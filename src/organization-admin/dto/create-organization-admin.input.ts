import { InputType, Field } from '@nestjs/graphql';
import { UserRole } from '../../common/enums/user-role.enum';

@InputType()
export class CreateOrganizationAdminInput {
  @Field()
  organizationId: string;

  @Field()
  fullName: string;

  @Field()
  email: string;

  @Field()
  password: string;

  @Field(() => UserRole, { defaultValue: UserRole.ADMIN })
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

