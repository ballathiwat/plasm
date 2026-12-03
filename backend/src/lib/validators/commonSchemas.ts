// src/lib/validators/commonSchemas.ts
// Shared Zod schemas used across multiple routes

import { z } from 'zod'

/** UUID/CUID id param */
export const idParams = z.object({
  id: z.string().min(1, 'กรุณาระบุ id'),
})

/** Pagination query params */
export const paginationQuery = z.object({
  page: z.coerce.number().int().min(1).optional().default(1),
  pageSize: z.coerce.number().int().min(1).max(200).optional().default(50),
})

/** Common text search */
export const searchQuery = z.object({
  q: z.string().max(200, 'คำค้นหายาวเกินไป').optional().default(''),
})
