'use client'
// src/components/ui/SubjectGrid.tsx

import { useState } from 'react'
import { Subject } from '@/types'

type Filter = 'todas' | 'favoritas' | 'disponivel' | 'em-breve'

interface SubjectGridProps {
  subjects: Subject[]
  showClassInfo?: boolean
}

export default function SubjectGrid({ subjects, showClassInfo = false }: SubjectGridProps) {
  const [filter, setFilter] = useState<Filter>('todas')
  const [items, setItems] = useState<Subject[]>(subjects)
  const [selected, setSelected] = useState<string | null>(null)

  const filtered = items.filter((s) => {
    if (filter === 'todas') return true
    if (filter === 'favoritas') return s.isFavorite
    return s.status === filter
  })

  const toggleFav = (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    setItems((prev) => prev.map((s) => s.id === id ? { ...s, isFavorite: !s.isFavorite } : s))
  }

  const selectedItem = items.find((s) => s.id === selected)

  const tabs: { key: Filter; label: string }[] = [
    { key: 'todas', label: 'Todas' },
    { key: 'favoritas', label: '⭐ Favoritas' },
    { key: 'disponivel', label: 'Disponíveis' },
    { key: 'em-breve', label: 'Em breve' },
  ]

  return (
    <div style={{ marginBottom: 24 }}>
      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 16, flexWrap: 'wrap' }}>
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setFilter(t.key)}
            style={{
              padding: '7px 18px', borderRadius: 99, fontSize: '0.82rem', fontWeight: 700,
              cursor: 'pointer', border: 'none', fontFamily: 'Nunito, sans-serif',
              background: filter === t.key ? 'var(--accent)' : 'var(--card)',
              color: filter === t.key ? 'white' : 'var(--muted)',
              boxShadow: 'var(--shadow)',
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Selected banner */}
      {selected && selectedItem && (
        <div style={{
          background: '#ede9fe', borderRadius: 10, padding: '10px 16px',
          display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16,
          fontWeight: 700, fontSize: '0.88rem', color: 'var(--accent)',
        }}>
          <span>📚</span>
          <span>Visualizando: {selectedItem.name}</span>
          <button
            onClick={() => setSelected(null)}
            style={{ marginLeft: 'auto', background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer', fontSize: '1.1rem' }}
          >
            ✕
          </button>
        </div>
      )}

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
        {filtered.map((s) => (
          <div
            key={s.id}
            onClick={() => setSelected(s.id === selected ? null : s.id)}
            style={{
              background: 'var(--card)', borderRadius: 'var(--radius)', overflow: 'hidden',
              boxShadow: 'var(--shadow)', cursor: 'pointer',
              border: `2px solid ${s.id === selected ? 'var(--accent)' : 'transparent'}`,
            }}
          >
            <div style={{
              height: 80, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '2rem', position: 'relative',
              background: `linear-gradient(135deg, ${s.gradientFrom}, ${s.gradientTo})`,
            }}>
              <span
                onClick={(e) => toggleFav(s.id, e)}
                style={{ position: 'absolute', top: 7, left: 8, fontSize: '1rem', cursor: 'pointer', filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.3))' }}
              >
                {s.isFavorite ? '⭐' : '☆'}
              </span>
              {s.emoji}
            </div>
            <div style={{ height: 3, background: 'var(--border)' }}>
              <div style={{ height: '100%', width: `${s.progress}%`, background: 'var(--accent2)' }} />
            </div>
            <div style={{ padding: '10px 12px 12px' }}>
              <div style={{ fontWeight: 800, fontSize: '0.82rem', lineHeight: 1.3, marginBottom: 2 }}>{s.name}</div>
              <div style={{ fontSize: '0.68rem', color: 'var(--muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.3px' }}>
                {showClassInfo && s.studentCount ? `6º ano B · ${s.studentCount} alunos` : '6º ano B'}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, fontSize: '0.68rem', color: 'var(--muted)' }}>
                <span>{s.endDate ? `Encerra: ${s.endDate}` : s.startDate ? `Início: ${s.startDate}` : ''}</span>
                {s.status === 'em-breve'
                  ? <span style={{ color: 'var(--accent3)', fontWeight: 700 }}>Em breve</span>
                  : showClassInfo && s.classAvg !== undefined
                    ? <span style={{ color: 'var(--accent2)', fontWeight: 700 }}>média {s.classAvg.toFixed(1)}</span>
                    : <span style={{ color: 'var(--accent2)', fontWeight: 700 }}>{s.progress}% concluído</span>
                }
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
