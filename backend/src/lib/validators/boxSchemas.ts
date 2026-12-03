// src/lib/validators/boxSchemas.ts
// Zod schemas for box routes

import { z } from 'zod'

export const createBoxBody = z.object({
  boxName: z.string().max(100).optional(),
  type: z.string({ message: 'กรุณาระบุชนิดพลาสมา' }).min(1, 'กรุณาระบุชนิดพลาสมา'),
  blood: z.string({ message: 'กรุณาระบุหมู่เลือด' }).min(1, 'กรุณาระบุหมู่เลือด'),
  zoneId: z.string({ message: 'กรุณาระบุสถานที่' }).min(1, 'กรุณาระบุสถานที่'),
  shelf: z.string({ message: 'กรุณาระบุชั้นวาง' }).min(1, 'กรุณาระบุชั้นวาง'),
  collectionDate: z.string({ message: 'กรุณาระบุวันที่เก็บ' }).min(1, 'กรุณาระบุวันที่เก็บ'),
  units: z.array(z.string()).min(1, 'กรุณาเพิ่ม Unit อย่างน้อย 1 รายการ'),
  level: z.coerce.number().int().min(1).optional(),
  position: z.coerce.number().int().min(1).optional(),
})

export const moveBoxBody = z.object({
  zoneId: z.string({ message: 'กรุณาระบุสถานที่' }).min(1, 'กรุณาระบุสถานที่'),
  shelf: z.string({ message: 'กรุณาระบุชั้นวาง' }).min(1, 'กรุณาระบุชั้นวาง'),
  level: z.coerce.number().int().min(1).optional(),
  position: z.coerce.number().int().min(1).optional(),
})
