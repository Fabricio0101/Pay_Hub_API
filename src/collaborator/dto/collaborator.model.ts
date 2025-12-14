import { ObjectType, Field, ID } from '@nestjs/graphql';
import { UserRole } from '../../common/enums/user-role.enum';
import { Organization } from '../../organization/dto/organization.model';
import { Client } from '../../client/dto/client.model';

@ObjectType()
export class Collaborator {
  @Field(() => ID)
  id: string;

  @Field()
  organizationId: string;

  @Field()
  fullName: string;

  @Field({ nullable: true })
  specialty?: string;

  @Field()
  email: string;

  @Field(() => UserRole)
  role: UserRole;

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

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;

  @Field(() => Organization, { nullable: true })
  organization?: Organization;

  @Field(() => [Client], { nullable: true })
  clients?: Client[];
}

