// src/lib/validators/committeeSchemas.ts
// Zod schemas for extCommittee routes

import { z } from 'zod'

const committeeRoleEnum = z.enum(['VERIFIER', 'STORER', 'APPROVER'], {
  message: 'role ต้องเป็น VERIFIER, STORER หรือ APPROVER',
})

export const setCommitteeBody = z.object({
  members: z
    .array(
      z.object({
        userId: z.string().min(1, 'กรุณาระบุ userId'),
        role: committeeRoleEnum,
      }),
    )
    .default([]),
})

export const committeeDecideBody = z.object({
  decision: z.enum(['approve', 'reject'], {
    message: 'decision ต้องเป็น approve หรือ reject',
  }),
  reason: z.string().max(500, 'เหตุผลยาวเกินไป').optional(),
  pin: z.string({ message: 'กรุณากรอก PIN' }).min(1, 'กรุณากรอก PIN'),
})

export const batchApproveBody = z.object({
  ids: z
    .array(z.string().min(1))
    .min(1, 'กรุณาเลือกเอกสารอย่างน้อย 1 รายการ')
    .max(100, 'สูงสุด 100 รายการต่อครั้ง'),
  pin: z.string({ message: 'กรุณากรอก PIN' }).min(1, 'กรุณากรอก PIN'),
})
