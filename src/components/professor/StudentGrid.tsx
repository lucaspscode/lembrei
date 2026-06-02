// src/components/professor/StudentGrid.tsx
import { STUDENTS } from '@/lib/data'

function avgColor(avg: number): string {
  if (avg >= 8) return 'var(--accent2)'
  if (avg >= 6.5) return 'var(--accent)'
  return 'var(--accent3)'
}

export default function StudentGrid() {
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <div style={{ fontWeight: 800, fontSize: '1rem' }}>👥 Turma — 6º ano B</div>
        <span style={{ fontSize: '0.72rem', fontWeight: 700, padding: '3px 9px', borderRadius: 99, background: '#d1fae5', color: '#065f46' }}>
          10 alunos
        </span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10 }}>
        {STUDENTS.map((s) => (
          <div
            key={s.id}
            style={{
              background: 'var(--bg)', borderRadius: 12, padding: '12px 8px',
              textAlign: 'center', cursor: 'pointer', border: '2px solid transparent',
            }}
          >
            <div style={{
              width: 40, height: 40, borderRadius: '50%', margin: '0 auto 6px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 800, fontSize: '0.85rem', color: 'white',
              background: `linear-gradient(135deg, ${s.gradientFrom}, ${s.gradientTo})`,
            }}>
              {s.initials}
            </div>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, lineHeight: 1.2 }}>{s.name}</div>
            <div style={{ fontSize: '0.8rem', fontWeight: 900, marginTop: 4, color: avgColor(s.avg) }}>
              {s.avg.toFixed(1)}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
