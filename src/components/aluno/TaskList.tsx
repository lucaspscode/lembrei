'use client'
// src/components/aluno/TaskList.tsx

import { useState } from 'react'
import { Task } from '@/types'
import { TASKS } from '@/lib/data'

const subjectTagStyle: Record<string, { bg: string; color: string }> = {
  'Matemática': { bg: '#dbeafe', color: '#1d4ed8' },
  'Português':  { bg: '#fef3c7', color: '#92400e' },
  'História':   { bg: '#d1fae5', color: '#065f46' },
  'Ciências':   { bg: '#fce7f3', color: '#9d174d' },
  'Arte':       { bg: '#ede9fe', color: '#5b21b6' },
  'Geografia':  { bg: '#e0f2fe', color: '#0369a1' },
}

type Filter = 'todas' | 'pendentes'

export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>(TASKS)
  const [filter, setFilter] = useState<Filter>('todas')

  const toggle = (id: string) => {
    setTasks((prev) => prev.map((t) => t.id === id ? { ...t, done: !t.done } : t))
  }

  const visible = tasks.filter((t) => filter === 'todas' || !t.done)
  const pendingCount = tasks.filter((t) => !t.done).length

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, flexWrap: 'wrap', gap: 8 }}>
        <div style={{ fontWeight: 800, fontSize: '1rem', display: 'flex', alignItems: 'center', gap: 8 }}>
          📋 Tarefas
          <span style={{ fontSize: '0.72rem', fontWeight: 700, padding: '3px 9px', borderRadius: 99, background: '#ede9fe', color: 'var(--accent)' }}>
            {pendingCount} pendentes
          </span>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          {(['todas', 'pendentes'] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                padding: '6px 14px', borderRadius: 99, fontSize: '0.8rem', fontWeight: 700,
                cursor: 'pointer', border: 'none', fontFamily: 'Nunito, sans-serif',
                background: filter === f ? 'var(--accent)' : 'var(--bg)',
                color: filter === f ? 'white' : 'var(--muted)',
              }}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {visible.map((task) => {
          const tag = subjectTagStyle[task.subject] ?? { bg: '#f3f4f6', color: '#374151' }
          return (
            <div
              key={task.id}
              onClick={() => toggle(task.id)}
              style={{
                display: 'flex', alignItems: 'flex-start', gap: 12,
                padding: 12, borderRadius: 10, background: 'var(--bg)', cursor: 'pointer',
                opacity: task.done ? 0.5 : 1,
              }}
            >
              <div style={{
                width: 20, height: 20, borderRadius: 6, flexShrink: 0, marginTop: 2,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: task.done ? 'none' : '2px solid var(--border)',
                background: task.done ? 'var(--accent2)' : 'transparent',
                color: 'white', fontSize: '0.8rem',
              }}>
                {task.done ? '✓' : ''}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', textDecoration: task.done ? 'line-through' : 'none' }}>
                  {task.name}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginTop: 2 }}>
                  {task.dueDate}
                  <span style={{ fontSize: '0.7rem', fontWeight: 700, padding: '2px 8px', borderRadius: 99, display: 'inline-block', marginLeft: 6, background: tag.bg, color: tag.color }}>
                    {task.subject}
                  </span>
                  {task.urgent && !task.done && (
                    <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--accent4)', marginLeft: 6 }}>⚡ Urgente</span>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
