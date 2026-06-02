'use client'
// src/components/professor/GradeInput.tsx

import { useState } from 'react'
import { GRADES } from '@/lib/data'

function getStatus(v: number): { label: string; bg: string; color: string } {
  if (v >= 7) return { label: 'OK',      bg: '#d1fae5', color: '#065f46' }
  if (v >= 5) return { label: 'Risco',   bg: '#fef3c7', color: '#92400e' }
  return            { label: 'Atenção',  bg: '#fee2e2', color: '#991b1b' }
}

interface GradeRow { studentName: string; value: number }

interface GradeInputProps {
  onSave: () => void
}

export default function GradeInput({ onSave }: GradeInputProps) {
  const [rows, setRows] = useState<GradeRow[]>(GRADES)

  const updateGrade = (index: number, value: number) => {
    setRows((prev) => prev.map((r, i) => i === index ? { ...r, value } : r))
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <div style={{ fontWeight: 800, fontSize: '1rem' }}>📝 Lançar Notas</div>
        <span style={{ fontSize: '0.72rem', fontWeight: 700, padding: '3px 9px', borderRadius: 99, background: '#fef3c7', color: '#92400e' }}>
          Matemática
        </span>
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            {['Aluno', 'Nota', 'Status'].map((h) => (
              <th key={h} style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.5px', padding: '8px 10px', textAlign: 'left', borderBottom: '2px solid var(--border)' }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => {
            const status = getStatus(row.value)
            return (
              <tr key={row.studentName}>
                <td style={{ padding: '10px', fontSize: '0.88rem', borderBottom: '1px solid var(--border)', fontWeight: 700 }}>
                  {row.studentName}
                </td>
                <td style={{ padding: '10px', borderBottom: '1px solid var(--border)' }}>
                  <input
                    type="number"
                    min={0}
                    max={10}
                    step={0.1}
                    value={row.value}
                    onChange={(e) => updateGrade(i, parseFloat(e.target.value) || 0)}
                    style={{
                      width: 60, padding: '4px 8px', border: '2px solid var(--border)', borderRadius: 8,
                      fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: '0.88rem',
                      textAlign: 'center', outline: 'none',
                    }}
                  />
                </td>
                <td style={{ padding: '10px', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ fontSize: '0.72rem', fontWeight: 700, padding: '3px 10px', borderRadius: 99, background: status.bg, color: status.color }}>
                    {status.label}
                  </span>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>

      <button
        onClick={onSave}
        style={{
          width: '100%', marginTop: 14, padding: 12, borderRadius: 10, border: 'none',
          background: 'var(--accent3)', color: 'white', fontFamily: 'Nunito, sans-serif',
          fontWeight: 800, fontSize: '0.9rem', cursor: 'pointer',
        }}
      >
        💾 Salvar notas
      </button>
    </div>
  )
}
