import { z } from 'zod'

const datePattern = /^\d{4}-\d{2}-\d{2}$/

export const movementsQuery = z.object({
  from: z.string().regex(datePattern, 'กรุณาเลือกวันที่ให้ครบ'),
  to: z.string().regex(datePattern, 'กรุณาเลือกวันที่ให้ครบ'),
  types: z.string().max(500).optional(),
  blood: z.string().max(20).optional(),
})
