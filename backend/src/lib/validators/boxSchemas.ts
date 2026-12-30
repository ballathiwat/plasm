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

export const correctBloodBody = z.object({
  /** หมู่เดิมที่ผู้ใช้เห็นบนหน้าจอ — ไม่ตรงกับปัจจุบัน = มีคนแก้ไปแล้ว */
  fromBlood: z.string({ message: 'กรุณาระบุหมู่เลือดเดิม' }).min(1, 'กรุณาระบุหมู่เลือดเดิม'),
  blood: z.string({ message: 'กรุณาเลือกหมู่เลือดที่ถูกต้อง' }).min(1, 'กรุณาเลือกหมู่เลือดที่ถูกต้อง'),
  reason: z.string({ message: 'กรุณาระบุเหตุผล' }).trim().min(1, 'กรุณาระบุเหตุผล').max(300, 'เหตุผลยาวเกิน 300 ตัวอักษร'),
})

export const moveBoxBody = z.object({
  zoneId: z.string({ message: 'กรุณาระบุสถานที่' }).min(1, 'กรุณาระบุสถานที่'),
  shelf: z.string({ message: 'กรุณาระบุชั้นวาง' }).min(1, 'กรุณาระบุชั้นวาง'),
  level: z.coerce.number().int().min(1).optional(),
  position: z.coerce.number().int().min(1).optional(),
})
