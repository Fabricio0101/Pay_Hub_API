import { ObjectType, Field, ID } from '@nestjs/graphql';
import { UserRole } from '../../common/enums/user-role.enum';
import { Organization } from '../../organization/dto/organization.model';

@ObjectType()
export class OrganizationAdmin {
  @Field(() => ID)
  id: string;

  @Field()
  organizationId: string;

  @Field()
  fullName: string;

  @Field()
  email: string;

  @Field(() => UserRole)
  role: UserRole;

  @Field({ nullable: true })
  address?: string;

  @Field({ nullable: true })
  neighborhood?: string;

  @Field({ nullable: true })
  phone?: string;

  @Field({ nullable: true })
  zipCode?: string;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;

  @Field(() => Organization, { nullable: true })
  organization?: Organization;
}

