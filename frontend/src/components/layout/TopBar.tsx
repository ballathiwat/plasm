// ============================================================
//  frontend/src/components/layout/TopBar.tsx
// ============================================================

import { useState, useRef, useEffect, useCallback } from 'react'
import { User, ChevronDown, UserCircle, LogOut } from 'lucide-react'
import { PAGE_TITLES, type UserRole } from '../../types/navigation'
import NotificationBell from './NotificationBell'
import type { MinStockStatusItem } from '../../helpers/minStock'

interface TopBarProps {
  activeModule: string
  userName: string
  userRole: UserRole
  onNavigate?: (key: string) => void
  notificationCount?: number
  approvalCount?: number
  /** คู่ ชนิด × หมู่ ที่ ต่ำกว่าขั้นต่ำ / ใกล้ต่ำ */
  stockAlerts?: MinStockStatusItem[]
  onNotificationAcknowledge?: (n: MinStockStatusItem) => Promise<void> | void
  userId?: string
  onLogout?: () => void | Promise<void>
}

export default function TopBar({
  activeModule, userName, userRole, onNavigate,
  notificationCount = 0, approvalCount = 0, stockAlerts = [], onNotificationAcknowledge, userId = '',
  onLogout,
}: TopBarProps) {
  const title = PAGE_TITLES[activeModule] || 'BLIS'
  const [showMenu, setShowMenu] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  // ปิด dropdown เมื่อคลิกนอก
  useEffect(() => {
    if (!showMenu) return
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setShowMenu(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [showMenu])

  // กด Escape → ปิด dropdown แล้ว focus กลับปุ่มผู้ใช้
  useEffect(() => {
    if (!showMenu) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowMenu(false)
        triggerRef.current?.focus()
      }
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [showMenu])

  const handleLogout = useCallback(async () => {
    if (loggingOut || !onLogout) return
    setLoggingOut(true)
    setShowMenu(false)
    try {
      await onLogout()
    } finally {
      setLoggingOut(false)
    }
  }, [loggingOut, onLogout])

  return (
    <header
      className="flex items-center justify-between gap-3 px-4 md:px-6 flex-none"
      style={{ height: 56, background: 'var(--surface)', borderBottom: '1px solid var(--border)' }}
    >
      <h1 className="truncate" style={{ fontWeight: 700, fontSize: 18, lineHeight: '28px', minWidth: 0 }}>{title}</h1>

      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        {/* 🔔 Notification Bell */}
        <NotificationBell
          totalCount={notificationCount}
          approvalCount={approvalCount}
          stockAlerts={stockAlerts}
          onAcknowledge={onNotificationAcknowledge}
          onNavigate={onNavigate}
          userId={userId}
        />

        {/* User menu */}
        <div ref={menuRef} style={{ position: 'relative' }}>
          <button
            ref={triggerRef}
            onClick={() => setShowMenu(!showMenu)}
            aria-haspopup="menu"
            aria-expanded={showMenu}
            style={{
              display: 'flex', alignItems: 'center', gap: 8,
              background: 'none', border: 'none', cursor: 'pointer',
              padding: '4px 8px', borderRadius: 'var(--radius-md, 8px)',
              transition: 'background 0.15s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--surface-raised, #F4F4F5)' }}
            onMouseLeave={(e) => { if (!showMenu) e.currentTarget.style.background = 'none' }}
          >
            <span className="hidden sm:inline" style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-secondary)' }}>{userName}</span>
            <div style={{
              width: 32, height: 32, borderRadius: '50%', background: 'var(--surface-raised)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <User size={16} color="var(--text-secondary)" />
            </div>
            <ChevronDown size={14} color="var(--text-secondary)" style={{
              transition: 'transform 0.15s', transform: showMenu ? 'rotate(180deg)' : 'rotate(0deg)',
            }} />
          </button>

          {showMenu && (
            <div
              role="menu"
              style={{
                position: 'absolute', top: '100%', right: 0, marginTop: 4, minWidth: 180,
                background: 'var(--surface, #fff)', border: '1px solid var(--border)',
                borderRadius: 'var(--radius-md, 8px)', boxShadow: 'var(--shadow-md)',
                overflow: 'hidden', animation: 'plasm-fade-in 0.15s ease', zIndex: 50,
              }}
            >
              <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)' }}>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{userName}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
                  {userRole === 'ADMIN' ? 'ผู้ดูแลระบบ' : 'เจ้าหน้าที่'}
                </div>
              </div>
              <button
                role="menuitem"
                onClick={() => { setShowMenu(false); onNavigate?.('profile') }}
                style={{
                  width: '100%', display: 'flex', alignItems: 'center', gap: 10,
                  padding: '10px 16px', background: 'none', border: 'none', cursor: 'pointer',
                  fontSize: 13, color: 'var(--text)', fontFamily: 'inherit', transition: 'background 0.1s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--surface-raised, #F4F4F5)' }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'none' }}
              >
                <UserCircle size={16} color="var(--text-secondary)" /> โปรไฟล์
              </button>
              {onLogout && (
                <button
                  role="menuitem"
                  onClick={handleLogout}
                  disabled={loggingOut}
                  aria-busy={loggingOut}
                  style={{
                    width: '100%', display: 'flex', alignItems: 'center', gap: 10,
                    padding: '10px 16px', background: 'none', border: 'none',
                    borderTop: '1px solid var(--border)',
                    cursor: loggingOut ? 'not-allowed' : 'pointer',
                    fontSize: 13, color: '#DC2626', fontFamily: 'inherit',
                    transition: 'background 0.1s', opacity: loggingOut ? 0.6 : 1,
                  }}
                  onMouseEnter={(e) => { if (!loggingOut) e.currentTarget.style.background = '#FEF2F2' }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = 'none' }}
                >
                  <LogOut size={16} color="#DC2626" />
                  {loggingOut ? 'กำลังออกจากระบบ...' : 'ออกจากระบบ'}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  )
}