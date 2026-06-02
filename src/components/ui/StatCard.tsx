// src/components/ui/StatCard.tsx
import { StatCard as StatCardType } from '@/types'

const colorMap = {
  blue:  { border: 'var(--accent)',  value: 'var(--accent)'  },
  green: { border: 'var(--accent2)', value: 'var(--accent2)' },
  amber: { border: 'var(--accent3)', value: 'var(--accent3)' },
  red:   { border: 'var(--accent4)', value: 'var(--accent4)' },
}

export default function StatCard({ label, value, sub, color }: StatCardType) {
  const c = colorMap[color]
  return (
    <div style={{
      background: 'var(--card)', borderRadius: 'var(--radius)', padding: 18,
      boxShadow: 'var(--shadow)', display: 'flex', flexDirection: 'column', gap: 6,
      borderLeft: `4px solid ${c.border}`,
    }}>
      <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.5px' }}>
        {label}
      </div>
      <div style={{ fontSize: '2rem', fontWeight: 900, lineHeight: 1, color: c.value }}>
        {value}
      </div>
      <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{sub}</div>
    </div>
  )
}
