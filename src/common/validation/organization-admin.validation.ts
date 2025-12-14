import { z } from 'zod';

export const createOrganizationAdminSchema = z.object({
  organizationId: z
    .string('organizationId é obrigatório para criar um admin')
    .uuid('organizationId deve ser um UUID válido'),

  fullName: z
    .string('O nome completo é obrigatório')
    .min(3, 'O nome completo deve ter no mínimo 3 caracteres')
    .max(255, 'O nome completo deve ter no máximo 255 caracteres'),

  email: z
    .string('O email é obrigatório')
    .email('Email inválido')
    .toLowerCase()
    .max(255, 'O email deve ter no máximo 255 caracteres'),

  password: z
    .string('A senha é obrigatória')
    .min(8, 'A senha deve ter no mínimo 8 caracteres')
    .regex(
      /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{8,}$/,
      'A senha deve conter pelo menos uma letra e um número',
    ),

  role: z.enum(['ADMIN', 'COLLABORATOR']).optional().default('ADMIN'),

  address: z.string().optional(),
  neighborhood: z.string().optional(),
  phone: z.string().optional(),
  zipCode: z.string().optional(),
});

export type CreateOrganizationAdminValidationInput = z.infer<
  typeof createOrganizationAdminSchema
>;
