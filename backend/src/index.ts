// src/index.ts
// BLIS Backend — Express + Prisma + PostgreSQL

import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import { authGuard } from './middleware/auth'
import cookieParser from 'cookie-parser'
import { prisma } from './lib/prisma'

// Routes
import authRoutes from './routes/auth'
import boxRoutes from './routes/boxes'
import unitRoutes from './routes/units'
import stockRoutes from './routes/stock'
import logRoutes from './routes/log'
import settingsRoutes from './routes/settings'
import usersRoutes from './routes/users'
import masterRoutes from './routes/master'
import lockRoutes from './routes/locks'
import reportRoutes from './routes/reports'
import extRoutes from './routes/ext'
import extCommitteeRoutes from './routes/extCommittee'
import extReportRoutes from './routes/extReport'
import extStockRoutes from './routes/extStock'
import notificationRoutes from './routes/notifications'

const app = express()
app.set('trust proxy', 1)
const PORT = process.env.PORT || 3000

// ===== Middleware =====
app.use(helmet())

// Global rate limit — กัน brute force / DDoS ทุก endpoint
// (login มี limiter แยกที่เข้มกว่าอยู่แล้วใน routes/auth.ts)
const globalLimiter = rateLimit({
  windowMs: 1 * 60 * 1000,  // 1 นาที
  limit: 200,                // 200 req / นาที / IP
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { message: 'คำขอมากเกินไป กรุณารอสักครู่' },
})
app.use(globalLimiter)

app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true,
}))
app.use(express.json({ limit: '1mb' }))       // สำหรับ JSON routes ปกติ
app.use(express.urlencoded({ limit: '1mb', extended: true }))
app.use(cookieParser())

// ป้องกัน browser/proxy cache ข้อมูลผู้ป่วยและข้อมูลสำคัญ
app.use('/api', (_req, res, next) => {
  res.set('Cache-Control', 'no-store')
  res.set('Pragma', 'no-cache')
  next()
})

// ===== Health check =====
app.get('/api/v1/health', (_req, res) => {
  res.json({ status: 'ok', service: 'plasm-backend' })
})

// ===== Public routes =====
app.use('/api/v1/auth', authRoutes)

// ===== Protected routes =====
app.use('/api/v1/boxes', authGuard, boxRoutes)
app.use('/api/v1/units', authGuard, unitRoutes)
app.use('/api/v1/stock', authGuard, stockRoutes)
app.use('/api/v1/log', authGuard, logRoutes)
app.use('/api/v1/settings', authGuard, settingsRoutes)
app.use('/api/v1/users', authGuard, usersRoutes)
app.use('/api/v1/master', authGuard, masterRoutes)
app.use('/api/v1/locks', authGuard, lockRoutes)
app.use('/api/v1/reports', authGuard, reportRoutes)
app.use('/api/v1/notifications', authGuard, notificationRoutes)
app.use('/api/v1/ext/reports', authGuard, extReportRoutes)
app.use('/api/v1/ext/stock', authGuard, extStockRoutes)
app.use('/api/v1/ext', authGuard, extCommitteeRoutes)
app.use('/api/v1/ext', authGuard, extRoutes)
  // /uploads ไม่เปิดสาธารณะแล้ว — ไฟล์แนบ ext เปิดผ่าน GET /api/v1/ext/attachments/:id/file

// ===== Start =====
app.listen(PORT, async () => {
  console.log(`🚀 BLIS backend running at http://localhost:${PORT}`)
  console.log(`📋 API base: http://localhost:${PORT}/api/v1`)

  // Warm up Prisma connection pool — ป้องกัน login ครั้งแรก timeout
  try {
    await prisma.$connect()
    console.log('✅ Database connected')
  } catch (err) {
    console.error('❌ Database connection failed:', err)
  }
})