import { ZodSchema, ZodError } from 'zod';
import { BadRequestException } from '@nestjs/common';

export const validateWithZod = <T>(schema: ZodSchema<T>, data: unknown): T => {
  try {
    return schema.parse(data);
  } catch (error) {
    if (error instanceof ZodError) {
      const errorMessages = error.issues.map((err) => {
        const path = err.path.join('.');
        return `${path ? `${path}: ` : ''}${err.message}`;
      });

      throw new BadRequestException({
        message: 'Erro de validação',
        errors: errorMessages,
      });
    }

    throw error;
  }
};
