import { z } from 'zod';

const MAX_DATE_RANGE_DAYS = 365;

export const salesHistorySchema = z
  .object({
    startDate: z.coerce.date(),
    endDate: z.coerce.date(),
    groupBy: z.enum(['DAY', 'WEEK', 'MONTH']),
  })
  .refine((data) => data.startDate <= data.endDate, {
    message: 'INVALID_DATE_RANGE',
    path: ['startDate'],
  })
  .refine((data) => {
    const days = (data.endDate.getTime() - data.startDate.getTime()) / (1000 * 60 * 60 * 24);
    return days <= MAX_DATE_RANGE_DAYS;
  }, {
    message: 'DATE_RANGE_TOO_LARGE',
    path: ['endDate'],
  });

export type SalesHistoryValidationInput = z.infer<typeof salesHistorySchema>;
