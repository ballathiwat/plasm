// src/lib/validators/extSchemas.ts
// Zod schemas for ext (external blood) routes
//
// Note: POST /documents ใช้ multipart/form-data (multer) ทำให้ค่าทุกตัวเป็น string
// ใช้ z.coerce หรือ .transform() เพื่อแปลงเป็นประเภทที่ถูกต้อง

import { z } from 'zod'

// ========== Query schemas ==========

// UUID-ish string (cuid/uuid) for :id params
const idParam = z.object({
  id: z.string().min(1, 'กรุณาระบุ id'),
})

export const extIdParams = idParam

export const extListQuery = z.object({
  page: z.coerce.number().int().min(1).optional().default(1),
  limit: z.coerce.number().int().min(1).max(100).optional().default(20),
  status: z.string().optional(),
  sourceId: z.string().optional(),
  bloodProductId: z.string().optional(),
  bloodGroup: z.string().optional(),
  dateFrom: z.string().optional(),
  dateTo: z.string().optional(),
  search: z.string().max(200, 'คำค้นหายาวเกินไป').optional(),
})

export const extNextBoxLabelQuery = z.object({
  plasmaType: z.string().min(1, 'กรุณาระบุชนิดพลาสมา'),
  bloodGroup: z.string().min(1, 'กรุณาระบุหมู่เลือด'),
})

export const extBagCheckQuery = z.object({
  bagNumber: z.string().min(1, 'กรุณาระบุเลขถุงเลือด'),
  excludeDocId: z.string().optional(),
})

// ========== Workflow schemas ==========

const extDocStatusEnum = z.enum([
  'DRAFT', 'PENDING', 'APPROVED', 'REJECTED', 'EXPORTED', 'CANCELLED',
])

export const extSubmitBody = z.object({
  action: z.enum(['submit', 'approve', 'reject', 'cancel', 'export'], {
    message: 'action ต้องเป็น submit, approve, reject, cancel หรือ export',
  }),
  rejectReason: z.string().max(500).optional(),
  pin: z.string().max(20).optional(),
})

// ========== Master data schemas (ext sources, blood products) ==========

export const extMasterCreateBody = z.object({
  name: z
    .string({ message: 'กรุณากรอกชื่อ' })
    .min(1, 'กรุณากรอกชื่อ')
    .max(200, 'ชื่อยาวเกินไป'),
})

export const extMasterUpdateBody = z.object({
  name: z.string().min(1).max(200).optional(),
  active: z.boolean().optional(),
})

// ========== PIN schemas ==========

export const extPinSetupBody = z.object({
  password: z
    .string({ message: 'กรุณากรอกรหัสผ่าน' })
    .min(1, 'กรุณากรอกรหัสผ่าน'),
  pin: z
    .string({ message: 'กรุณากรอก PIN' })
    .length(6, 'PIN ต้องมี 6 หลัก')
    .regex(/^\d{6}$/, 'PIN ต้องเป็นตัวเลข 6 หลัก'),
})

export const extPinVerifyBody = z.object({
  pin: z
    .string({ message: 'กรุณากรอก PIN' })
    .length(6, 'PIN ต้องมี 6 หลัก'),
})

// ========== Reorder schema ==========

export const extReorderBody = z.object({
  ids: z
    .array(z.string().min(1), { message: 'ids ต้องเป็น array' })
    .min(1, 'ต้องมีอย่างน้อย 1 รายการ')
    .max(200, 'จำนวน ids เกินขีดจำกัด'),
})

// ========== Export bags schema ==========

export const extExportBagsBody = z.object({
  bagIds: z
    .array(z.string().min(1), { message: 'กรุณาเลือกถุงเลือด' })
    .min(1, 'กรุณาเลือกถุงเลือดอย่างน้อย 1 ถุง')
    .max(500, 'สูงสุด 500 ถุงต่อครั้ง'),
  reasonId: z
    .string({ message: 'กรุณาเลือกเหตุผลการนำออก' })
    .min(1, 'กรุณาเลือกเหตุผลการนำออก'),
  exportDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'วันที่ต้องเป็นรูปแบบ YYYY-MM-DD').optional(),
  note: z.string().max(500, 'หมายเหตุยาวเกินไป').optional(),
  pin: z
    .string({ message: 'กรุณากรอก PIN' })
    .length(6, 'PIN ต้องมี 6 หลัก')
    .optional(),
})
