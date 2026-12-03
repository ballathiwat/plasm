// src/lib/validators/validate.ts
// Zod validation middleware for Express routes

import type { Request, Response, NextFunction } from 'express'
import type { ZodSchema, ZodError } from 'zod'

/**
 * Express middleware: validate req.body against a Zod schema.
 * On failure → 400 + first error message in Thai-friendly format.
 */
export function validateBody(schema: ZodSchema) {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body)
    if (!result.success) {
      const err = result.error as ZodError
      const first = err.issues[0]
      res.status(400).json({
        message: first?.message ?? 'ข้อมูลไม่ถูกต้อง',
        errors: err.issues.map((i) => ({
          path: i.path.join('.'),
          message: i.message,
        })),
      })
      return
    }
    // Replace body with parsed (coerced/trimmed) values
    req.body = result.data
    next()
  }
}

/**
 * Express middleware: validate req.query against a Zod schema.
 */
export function validateQuery(schema: ZodSchema) {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.query)
    if (!result.success) {
      const err = result.error as ZodError
      const first = err.issues[0]
      res.status(400).json({
        message: first?.message ?? 'พารามิเตอร์ไม่ถูกต้อง',
        errors: err.issues.map((i) => ({
          path: i.path.join('.'),
          message: i.message,
        })),
      })
      return
    }
    // Express 5 makes req.query a getter-only property;
    // override it so downstream handlers see parsed/coerced values
    Object.defineProperty(req, 'query', {
      value: result.data,
      writable: true,
      configurable: true,
    })
    next()
  }
}

/**
 * Express middleware: validate req.params against a Zod schema.
 */
export function validateParams(schema: ZodSchema) {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.params)
    if (!result.success) {
      const err = result.error as ZodError
      const first = err.issues[0]
      res.status(400).json({
        message: first?.message ?? 'พารามิเตอร์ไม่ถูกต้อง',
        errors: err.issues.map((i) => ({
          path: i.path.join('.'),
          message: i.message,
        })),
      })
      return
    }
    Object.defineProperty(req, 'params', {
      value: result.data,
      writable: true,
      configurable: true,
    })
    next()
  }
}
