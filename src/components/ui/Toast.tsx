'use client'
// src/components/ui/Toast.tsx

interface ToastProps {
  message: string | null
}

export default function Toast({ message }: ToastProps) {
  return (
    <div style={{
      position: 'fixed', bottom: 24, right: 24,
      background: 'var(--accent2)', color: 'white',
      padding: '12px 20px', borderRadius: 12, fontWeight: 700, fontSize: '0.88rem',
      boxShadow: '0 4px 20px rgba(0,0,0,0.15)', zIndex: 999,
      transform: message ? 'translateY(0)' : 'translateY(100px)',
      opacity: message ? 1 : 0,
      transition: 'all 0.3s',
      pointerEvents: 'none',
    }}>
      ✓ {message}
    </div>
  )
}
