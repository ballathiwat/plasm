import { z } from 'zod'

const datePattern = /^\d{4}-\d{2}-\d{2}$/

export const stockDailyQuery = z.object({
  days: z.coerce.number().int().min(1).max(30).default(7),
})

export const stockReportQuery = z.object({
  date: z.string().regex(datePattern, 'รูปแบบวันที่ไม่ถูกต้อง (YYYY-MM-DD)').optional(),
  from: z.string().regex(datePattern, 'รูปแบบวันที่ไม่ถูกต้อง (YYYY-MM-DD)').optional(),
  to: z.string().regex(datePattern, 'รูปแบบวันที่ไม่ถูกต้อง (YYYY-MM-DD)').optional(),
})

export const minStockBody = z.object({
  items: z.array(
    z.object({
      type: z.string().min(1),
      group: z.string().min(1),
      minUnits: z.number().int().min(0).max(1_000_000).nullable(),
    })
  ).min(1, 'รูปแบบข้อมูลไม่ถูกต้อง: items').max(2000),
})
