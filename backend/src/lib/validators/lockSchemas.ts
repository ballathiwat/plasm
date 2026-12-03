import { z } from 'zod'

export const lockCreateBody = z.object({
  zoneId: z.string().min(1, 'กรุณาระบุสถานที่'),
  shelf: z.string().min(1, 'กรุณาระบุชั้นวาง'),
  level: z.coerce.number().int().min(1).max(20),
  position: z.coerce.number().int().min(1).max(100),
})
