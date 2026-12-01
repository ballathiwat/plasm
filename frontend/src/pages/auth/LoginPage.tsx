// frontend/src/pages/auth/LoginPage.tsx

import { useState, useEffect, type FormEvent, type KeyboardEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import authService from '../../helpers/services/authService'
import { Loader2, AlertCircle, TriangleAlert } from 'lucide-react'
import FormInput from '../../components/common/FormInput'

/* ----------------------------------------------------------
   Types
---------------------------------------------------------- */
type FieldErrors = { username?: string; password?: string }
type FormError = { title: string; detail: string } | null

/* ----------------------------------------------------------
   Component
---------------------------------------------------------- */
export default function LoginPage() {
  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<FormError>(null)
  const [loading, setLoading] = useState(false)
  const [capsLock, setCapsLock] = useState(false)

  useEffect(() => {
    document.title = 'เข้าสู่ระบบ · BLIS'
  }, [])

  /* ── Field change handlers (clear field error on typing) ── */
  const handleUsernameChange = (val: string) => {
    setUsername(val)
    if (fieldErrors.username) setFieldErrors((p) => ({ ...p, username: undefined }))
  }
  const handlePasswordChange = (val: string) => {
    setPassword(val)
    if (fieldErrors.password) setFieldErrors((p) => ({ ...p, password: undefined }))
  }

  /* ── Caps Lock detection ── */
  const handlePasswordKey = (e: KeyboardEvent<HTMLInputElement>) => {
    setCapsLock(e.getModifierState('CapsLock'))
  }
  const handlePasswordBlur = () => setCapsLock(false)

  /* ── Submit ── */
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (loading) return // prevent double submit

    // Field-level validation
    const errors: FieldErrors = {}
    if (!username.trim()) errors.username = 'กรุณากรอกชื่อผู้ใช้'
    if (!password) errors.password = 'กรุณากรอกรหัสผ่าน'

    if (errors.username || errors.password) {
      setFieldErrors(errors)
      setFormError(null)
      // Focus first errored field after render
      queueMicrotask(() => {
        document.getElementById(errors.username ? 'username' : 'password')?.focus()
      })
      return
    }

    setFormError(null)
    setFieldErrors({})
    setLoading(true)

    try {
      await authService.login({ username: username.trim(), password })
      navigate('/', { replace: true })
    } catch (err: unknown) {
      const e = err as { statusCode?: number; message?: string }

      if (e.statusCode === 401) {
        // Wrong credentials
        setFormError({
          title: 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง',
          detail: 'ตรวจสอบตัวพิมพ์เล็ก-ใหญ่ และภาษาของแป้นพิมพ์ แล้วลองใหม่อีกครั้ง',
        })
        setPassword('')
        queueMicrotask(() => document.getElementById('password')?.focus())
      } else if (!e.statusCode || e.statusCode >= 500) {
        // Network error / server error / timeout
        setFormError({
          title: 'เชื่อมต่อเซิร์ฟเวอร์ไม่ได้',
          detail: 'ตรวจสอบเครือข่ายของโรงพยาบาล หากยังไม่ได้ กรุณาติดต่อฝ่าย IT',
        })
      } else {
        // Other errors
        setFormError({
          title: 'เข้าสู่ระบบไม่สำเร็จ',
          detail: e.message || 'กรุณาลองใหม่อีกครั้ง',
        })
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* ═══════════════════════════════════════════
          Left panel: branding (desktop)
         ═══════════════════════════════════════════ */}
      <div
        className="hidden md:flex"
        style={{
          flex: '1 1 60%',
          background: 'var(--primary, #2563EB)',
          position: 'relative',
          overflow: 'hidden',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '40px 48px 32px',
        }}
      >
        {/* Decorative circles */}
        <div aria-hidden="true">
          <div style={{
            position: 'absolute', top: -100, right: -60,
            width: 400, height: 400, borderRadius: '50%',
            background: 'rgba(255,255,255,0.08)',
          }} />
          <div style={{
            position: 'absolute', bottom: -80, left: -40,
            width: 300, height: 300, borderRadius: '50%',
            background: 'rgba(255,255,255,0.06)',
          }} />
          <div style={{
            position: 'absolute', top: '35%', right: '30%',
            width: 180, height: 180, borderRadius: '50%',
            background: 'rgba(255,255,255,0.04)',
          }} />
        </div>

        {/* Top: Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, position: 'relative' }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10,
            background: 'rgba(255,255,255,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 18, fontWeight: 700, color: '#fff',
          }}>
            B
          </div>
          <span style={{ fontSize: 18, fontWeight: 700, color: '#fff' }}>BLIS</span>
        </div>

        {/* Middle: Hero text */}
        <div style={{ position: 'relative' }}>
          <p style={{
            fontSize: 15, fontWeight: 600, letterSpacing: '0.02em',
            color: '#fff', marginBottom: 12,
          }}>
            Blood Located Intelligent Inventory System
          </p>
          <h1 style={{
            fontSize: 42, fontWeight: 700, color: '#fff',
            lineHeight: 1.25, marginBottom: 20,
          }}>
            ระบบจัดการคลัง<br />เลือดอัจฉริยะ
          </h1>
          <p style={{
            fontSize: 16, color: '#fff',
            lineHeight: 1.7, maxWidth: 420,
          }}>
            ติดตามสต็อก FFP แยกตามหมู่เลือด รู้ตำแหน่งทุก Unit และแจ้งเตือนเมื่อต่ำกว่าขั้นต่ำ
          </p>

          {/* Blood group circles */}
          <div aria-hidden="true" style={{ display: 'flex', gap: 10, marginTop: 32 }}>
            {['A', 'B', 'O', 'AB'].map((g) => (
              <div key={g} style={{
                width: 42, height: 42, borderRadius: '50%',
                background: 'rgba(255,255,255,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 14, fontWeight: 600, color: '#fff',
              }}>
                {g}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom: Copyright */}
        <p style={{ fontSize: 13, color: '#fff', position: 'relative' }}>
          © MedtechSoft
        </p>
      </div>

      {/* ═══════════════════════════════════════════
          Right panel: login form
         ═══════════════════════════════════════════ */}
      <div style={{
        flex: '1 1 40%',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'var(--background, #FAFAFA)',
      }}>
        <div className="px-5 py-8 md:px-6 md:py-10" style={{ width: '100%', maxWidth: 380 }}>
          {/* ── Mobile logo ── */}
          <div className="md:hidden" style={{ textAlign: 'center', marginBottom: 36 }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              width: 48, height: 48, borderRadius: 12,
              background: 'var(--primary, #2563EB)',
              fontSize: 22, fontWeight: 700, color: '#fff',
              marginBottom: 8,
            }}>
              B
            </div>
            <h1 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary, #18181B)', marginBottom: 4 }}>
              BLIS
            </h1>
            <p style={{ fontSize: 14, color: 'var(--text-secondary, #71717A)' }}>
              ระบบจัดการคลังเลือดอัจฉริยะ
            </p>
          </div>

          {/* ── Heading ── */}
          <h2 className="text-2xl md:text-[28px]" style={{
            fontWeight: 700,
            color: 'var(--text-primary, #18181B)',
            marginBottom: 8,
          }}>
            เข้าสู่ระบบ
          </h2>
          <p className="mb-7 md:mb-9" style={{
            fontSize: 15,
            color: 'var(--text-secondary, #71717A)',
          }}>
            ใช้บัญชีของธนาคารเลือด
          </p>

          {/* ── Form-level error (from API) ── */}
          {formError && (
            <div
              role="alert"
              style={{
                background: 'var(--danger-surface, #FEF2F2)',
                border: '1px solid #FECACA',
                borderRadius: 8,
                padding: '12px 14px',
                marginBottom: 24,
                display: 'flex',
                gap: 10,
                alignItems: 'flex-start',
              }}
            >
              <AlertCircle size={18} style={{ color: 'var(--danger-ink, #991B1B)', flexShrink: 0, marginTop: 1 }} />
              <div>
                <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--danger-ink, #991B1B)', marginBottom: 2 }}>
                  {formError.title}
                </p>
                <p style={{ fontSize: 13, color: 'var(--danger-ink, #991B1B)' }}>
                  {formError.detail}
                </p>
              </div>
            </div>
          )}

          <form noValidate onSubmit={handleSubmit}>
            {/* ── Username ── */}
            <div style={{ marginBottom: 20 }}>
              <FormInput
                id="username"
                label="ชื่อผู้ใช้"
                value={username}
                onChange={handleUsernameChange}
                error={fieldErrors.username}
                autoFocus
                autoComplete="username"
                autoCapitalize="none"
                spellCheck={false}
              />
            </div>

            {/* ── Password ── */}
            <div style={{ marginBottom: 12 }}>
              <FormInput
                id="password"
                type="password"
                label="รหัสผ่าน"
                value={password}
                onChange={handlePasswordChange}
                error={fieldErrors.password}
                autoComplete="current-password"
                disabled={loading}
                onKeyDown={handlePasswordKey}
                onKeyUp={handlePasswordKey}
                onBlur={handlePasswordBlur}
              />

              {/* Caps Lock warning */}
              {capsLock && (
                <div
                  role="status"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    marginTop: 4,
                    color: '#B45309',
                    fontSize: 12,
                    fontWeight: 500,
                  }}
                >
                  <TriangleAlert size={14} />
                  <span>Caps Lock เปิดอยู่</span>
                </div>
              )}
            </div>

            {/* ── Forgot password ── */}
            <p style={{
              marginBottom: 24,
              textAlign: 'right',
              fontSize: 13,
              color: 'var(--text-secondary, #71717A)',
            }}>
              ลืมรหัสผ่าน? ติดต่อผู้ดูแลระบบ
            </p>

            {/* ── Submit button ── */}
            <button
              type="submit"
              disabled={loading}
              aria-busy={loading || undefined}
              style={{
                width: '100%',
                height: 50,
                borderRadius: 25,
                border: 'none',
                background: loading
                  ? 'var(--text-disabled, #A1A1AA)'
                  : 'var(--primary, #2563EB)',
                color: '#fff',
                fontSize: 16,
                fontWeight: 600,
                cursor: loading ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                transition: 'background 0.15s, box-shadow 0.15s',
                outline: 'none',
              }}
              onMouseEnter={(e) => {
                if (!loading) e.currentTarget.style.background = 'var(--primary-hover, #1D4ED8)'
              }}
              onMouseLeave={(e) => {
                if (!loading) e.currentTarget.style.background = 'var(--primary, #2563EB)'
              }}
              onFocus={(e) => {
                e.currentTarget.style.boxShadow = '0 0 0 3px rgba(37,99,235,0.35)'
              }}
              onBlur={(e) => {
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              {loading && <Loader2 size={18} className="animate-spin" />}
              {loading ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ'}
            </button>
          </form>

          {/* ── Mobile copyright ── */}
          <p
            className="md:hidden"
            style={{
              textAlign: 'center',
              fontSize: 13,
              color: 'var(--text-secondary, #71717A)',
              marginTop: 32,
            }}
          >
            © MedtechSoft
          </p>
        </div>
      </div>
    </div>
  )
}