'use client'
// src/components/ui/Topbar.tsx

import { useAuth } from '@/lib/auth-context'

export default function Topbar() {
  const { user, logout } = useAuth()
  if (!user) return null

  const isTeacher = user.role === 'professor'

  return (
    <div style={{
      background: 'var(--card)', borderBottom: '1px solid var(--border)',
      padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      height: 60, position: 'sticky', top: 0, zIndex: 100, boxShadow: 'var(--shadow)',
    }}>
      <div style={{ fontWeight: 900, fontSize: '1.2rem', color: 'var(--accent)' }}>
        lembrei<span style={{ color: 'var(--accent2)' }}>+</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          background: 'var(--bg)', borderRadius: 99, padding: '6px 14px 6px 6px',
          fontWeight: 700, fontSize: '0.85rem',
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            background: isTeacher
              ? 'linear-gradient(135deg, #f59e0b, #ef4444)'
              : 'linear-gradient(135deg, var(--accent), var(--accent2))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'white', fontWeight: 800, fontSize: '0.8rem',
          }}>
            {user.initials}
          </div>
          <span>{user.name}</span>
        </div>
        <button
          onClick={logout}
          style={{
            background: 'none', border: '2px solid var(--border)', borderRadius: 99,
            padding: '6px 14px', fontFamily: 'Nunito, sans-serif', fontWeight: 700,
            fontSize: '0.8rem', cursor: 'pointer', color: 'var(--muted)',
          }}
        >
          Sair
        </button>
      </div>
    </div>
  )
}
