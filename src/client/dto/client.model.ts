import { ObjectType, Field, ID } from '@nestjs/graphql';
import { Organization } from '../../organization/dto/organization.model';
import { Collaborator } from '../../collaborator/dto/collaborator.model';

@ObjectType()
export class Client {
  @Field(() => ID)
  id: string;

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

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;

  @Field(() => Organization, { nullable: true })
  organization?: Organization;

  @Field(() => Collaborator, { nullable: true })
  collaborator?: Collaborator;
}

