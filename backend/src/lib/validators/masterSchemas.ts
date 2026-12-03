import { z } from 'zod'

// ───── codeMaster (plasma-types, blood-types) ─────
export const codeMasterCreateBody = z.object({
  code: z.string().min(1, 'กรุณาระบุรหัส').max(20, 'รหัสยาวเกินไป (สูงสุด 20 ตัวอักษร)'),
  name: z.string().max(100).optional().nullable(),
  color: z.string().max(20).optional().nullable(),
})

export const codeMasterUpdateBody = z.object({
  name: z.string().max(100).optional().nullable(),
  active: z.boolean().optional(),
  sort: z.coerce.number().int().optional(),
  color: z.string().max(20).optional().nullable(),
})

// ───── removal-reasons ─────
export const removalReasonCreateBody = z.object({
  name: z.string().min(1, 'กรุณาระบุหมายเหตุ').max(100, 'หมายเหตุยาวเกินไป (สูงสุด 100 ตัวอักษร)'),
})

export const removalReasonUpdateBody = z.object({
  name: z.string().min(1, 'กรุณาระบุหมายเหตุ').max(100, 'หมายเหตุยาวเกินไป (สูงสุด 100 ตัวอักษร)').optional(),
  active: z.boolean().optional(),
  sort: z.coerce.number().int().optional(),
})

// ───── zones ─────
export const zoneCreateBody = z.object({
  name: z.string().min(1, 'กรุณาระบุชื่อสถานที่').max(100),
})

export const zoneUpdateBody = z.object({
  name: z.string().max(100).optional(),
  active: z.boolean().optional(),
  sort: z.coerce.number().int().optional(),
})

// ───── shelves ─────
export const shelfCreateBody = z.object({
  code: z.string().min(1, 'กรุณาระบุชั้นวาง').max(20),
})

export const shelfUpdateBody = z.object({
  active: z.boolean().optional(),
  sort: z.coerce.number().int().optional(),
})
