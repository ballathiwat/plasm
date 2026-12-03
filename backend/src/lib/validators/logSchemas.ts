import { z } from 'zod'

const datePattern = /^\d{4}-\d{2}-\d{2}$/

export const logListQuery = z.object({
  action: z.string().max(50).optional(),
  blood: z.string().max(20).optional(),
  dateFrom: z.string().regex(datePattern).optional(),
  dateTo: z.string().regex(datePattern).optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
})
