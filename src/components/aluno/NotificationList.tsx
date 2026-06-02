// src/components/aluno/NotificationList.tsx
import { NOTIFICATIONS } from '@/lib/data'

const iconBg: Record<string, string> = {
  warn: '#fef3c7',
  info: '#dbeafe',
  ok:   '#d1fae5',
}

export default function NotificationList() {
  return (
    <div>
      <div style={{ fontWeight: 800, fontSize: '1rem', marginBottom: 16 }}>🔔 Avisos</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {NOTIFICATIONS.map((n) => (
          <div key={n.id} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: 12, borderRadius: 10, background: 'var(--bg)' }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10, flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.1rem', background: iconBg[n.type],
            }}>
              {n.icon}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{n.title}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginTop: 2 }}>{n.subtitle}</div>
            </div>
            <div style={{ fontSize: '0.7rem', color: 'var(--muted)', flexShrink: 0, marginTop: 2 }}>{n.time}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
