// src/components/aluno/GradeReport.tsx

interface SubjectGrade {
  name: string
  grade: number
  max: number
}

const grades: SubjectGrade[] = [
  { name: 'Matemática', grade: 8.5, max: 10 },
  { name: 'Português',  grade: 9.0, max: 10 },
  { name: 'História',   grade: 7.8, max: 10 },
  { name: 'Ciências',   grade: 8.5, max: 10 },
  { name: 'Geografia',  grade: 6.5, max: 10 },
]

function gradeClass(g: number): { color: string; fillClass: string } {
  if (g >= 8) return { color: 'var(--accent2)', fillClass: 'fill-a' }
  if (g >= 6.5) return { color: 'var(--accent)', fillClass: 'fill-b' }
  return { color: 'var(--accent3)', fillClass: 'fill-c' }
}

export default function GradeReport() {
  return (
    <div>
      <div style={{ fontWeight: 800, fontSize: '1rem', marginBottom: 16 }}>📊 Boletim</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {grades.map((s) => {
          const { color } = gradeClass(s.grade)
          const pct = (s.grade / s.max) * 100
          return (
            <div key={s.name}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 700, fontSize: '0.88rem' }}>{s.name}</span>
                <span style={{ fontWeight: 900, fontSize: '1rem', color }}>{s.grade.toFixed(1)}</span>
              </div>
              <div style={{ height: 6, borderRadius: 99, background: 'var(--border)', overflow: 'hidden', marginTop: 4 }}>
                <div style={{ height: '100%', width: `${pct}%`, borderRadius: 99, background: color }} />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
