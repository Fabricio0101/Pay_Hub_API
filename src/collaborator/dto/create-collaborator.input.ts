import { InputType, Field } from '@nestjs/graphql';
import { UserRole } from '../../common/enums/user-role.enum';

@InputType()
export class CreateCollaboratorInput {
  @Field()
  organizationId: string;

  @Field()
  fullName: string;

  @Field({ nullable: true })
  specialty?: string;

  @Field()
  email: string;

  @Field({ nullable: true })
  password?: string;

  @Field(() => UserRole, { defaultValue: UserRole.COLLABORATOR })
  role?: UserRole;

  @Field({ nullable: true })
  profileImageUrl?: string;

  @Field({ nullable: true })
  address?: string;

  @Field({ nullable: true })
  neighborhood?: string;

  @Field({ nullable: true })
  phone?: string;

  @Field({ nullable: true })
  zipCode?: string;
}

