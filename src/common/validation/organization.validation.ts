import { z } from 'zod';

export const createOrganizationSchema = z.object({
  name: z
    .string('O nome da organização é obrigatório')
    .min(2, 'O nome da organização deve ter no mínimo 2 caracteres')
    .max(255, 'O nome da organização deve ter no máximo 255 caracteres'),

  address: z.string().optional(),
  city: z.string().optional(),
  neighborhood: z.string().optional(),
  state: z.string().optional(),
  zipCode: z.string().optional(),

  adminFullName: z
    .string('O nome completo do administrador é obrigatório')
    .min(3, 'O nome completo deve ter no mínimo 3 caracteres')
    .max(255, 'O nome completo deve ter no máximo 255 caracteres'),

  adminEmail: z
    .string('O email do administrador é obrigatório')
    .email('Email inválido')
    .toLowerCase()
    .max(255, 'O email deve ter no máximo 255 caracteres'),

  adminPassword: z
    .string('A senha do administrador é obrigatória')
    .min(8, 'A senha deve ter no mínimo 8 caracteres')
    .regex(
      /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{8,}$/,
      'A senha deve conter pelo menos uma letra e um número',
    ),
});

export type CreateOrganizationValidationInput = z.infer<
  typeof createOrganizationSchema
>;
