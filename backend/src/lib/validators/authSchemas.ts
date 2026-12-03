// src/lib/validators/authSchemas.ts
// Zod schemas for auth routes

import { z } from 'zod'

export const loginSchema = z.object({
  username: z
    .string({ message: 'กรุณากรอกชื่อผู้ใช้' })
    .min(1, 'กรุณากรอกชื่อผู้ใช้')
    .max(100, 'ชื่อผู้ใช้ยาวเกินไป'),
  password: z
    .string({ message: 'กรุณากรอกรหัสผ่าน' })
    .min(1, 'กรุณากรอกรหัสผ่าน')
    .max(200, 'รหัสผ่านยาวเกินไป'),
})

export const changePasswordSchema = z.object({
  currentPassword: z
    .string({ message: 'กรุณากรอกรหัสผ่านเดิม' })
    .min(1, 'กรุณากรอกรหัสผ่านเดิม'),
  newPassword: z
    .string({ message: 'กรุณากรอกรหัสผ่านใหม่' })
    .min(1, 'กรุณากรอกรหัสผ่านใหม่')
    .max(200, 'รหัสผ่านยาวเกินไป'),
})
