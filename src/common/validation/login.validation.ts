import { z } from 'zod';

export const loginSchema = z.object({
  email: z
    .string('O email é obrigatório')
    .email('Email inválido')
    .toLowerCase()
    .max(255, 'O email deve ter no máximo 255 caracteres'),

  password: z.string('A senha é obrigatória'),
});

export type LoginValidationInput = z.infer<typeof loginSchema>;
