// src/lib/validators/userSchemas.ts
// Zod schemas for user management routes

import { z } from 'zod'

const roleEnum = z.enum(['ADMIN', 'STAFF', 'admin', 'staff'], {
  message: 'role ต้องเป็น ADMIN หรือ STAFF',
})

export const createUserSchema = z.object({
  username: z
    .string({ message: 'กรุณากรอกชื่อผู้ใช้' })
    .min(1, 'กรุณากรอกชื่อผู้ใช้')
    .max(100, 'ชื่อผู้ใช้ยาวเกินไป'),
  password: z
    .string({ message: 'กรุณากรอกรหัสผ่าน' })
    .min(1, 'กรุณากรอกรหัสผ่าน')
    .max(200, 'รหัสผ่านยาวเกินไป'),
  name: z
    .string({ message: 'กรุณากรอกชื่อ' })
    .min(1, 'กรุณากรอกชื่อ')
    .max(200, 'ชื่อยาวเกินไป'),
  role: roleEnum.optional().default('STAFF'),
})

export const updateUserSchema = z.object({
  name: z.string().min(1, 'ชื่อต้องไม่ว่าง').max(200).optional(),
  role: roleEnum.optional(),
  active: z.boolean({ message: 'active ต้องเป็น true/false' }).optional(),
  password: z.string().max(200, 'รหัสผ่านยาวเกินไป').optional(),
})
