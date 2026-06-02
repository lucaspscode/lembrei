// src/components/ui/Calendar.tsx
import { CALENDAR_EVENTS, CALENDAR_TODAY, CALENDAR_FIRST_DAY } from '@/lib/data'

const DAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']

export default function Calendar() {
  const emptyCells = Array.from({ length: CALENDAR_FIRST_DAY })
  const dayCells = Array.from({ length: 31 }, (_, i) => i + 1)

  return (
    <div>
      <div style={{ fontWeight: 800, fontSize: '0.95rem', marginBottom: 10, textAlign: 'center' }}>
        Março 2025
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, textAlign: 'center' }}>
        {DAYS.map((d) => (
          <div key={d} style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--muted)', padding: '4px 0' }}>{d}</div>
        ))}
        {emptyCells.map((_, i) => <div key={`empty-${i}`} />)}
        {dayCells.map((d) => {
          const isToday = d === CALENDAR_TODAY
          const hasEvent = CALENDAR_EVENTS.includes(d)
          return (
            <div
              key={d}
              style={{
                aspectRatio: '1', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.8rem', fontWeight: isToday ? 900 : 600, borderRadius: 8, cursor: 'pointer',
                position: 'relative',
                background: isToday ? 'var(--accent)' : 'transparent',
                color: isToday ? 'white' : 'inherit',
              }}
            >
              {d}
              {hasEvent && (
                <span style={{
                  position: 'absolute', bottom: 3, left: '50%', transform: 'translateX(-50%)',
                  width: 4, height: 4, borderRadius: '50%',
                  background: isToday ? 'white' : 'var(--accent3)',
                  display: 'block',
                }} />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
