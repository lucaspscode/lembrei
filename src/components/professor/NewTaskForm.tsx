'use client'
// src/components/professor/NewTaskForm.tsx

import { useState } from 'react'

const SUBJECTS = ['Matemática', 'Português', 'História', 'Ciências', 'Geografia', 'Arte', 'Educação Física']

interface NewTaskFormProps {
  onPublish: (desc: string) => void
}

export default function NewTaskForm({ onPublish }: NewTaskFormProps) {
  const [desc, setDesc] = useState('')
  const [subject, setSubject] = useState('')
  const [date, setDate] = useState('')

  const handleSubmit = () => {
    if (!desc || !subject) {
      alert('Preencha a descrição e a matéria!')
      return
    }
    onPublish(desc)
    setDesc('')
    setSubject('')
    setDate('')
  }

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '10px 14px', borderRadius: 10,
    border: '2px solid var(--border)', fontFamily: 'Nunito, sans-serif',
    fontSize: '0.88rem', outline: 'none',
  }

  return (
    <div>
      <div style={{ fontWeight: 800, fontSize: '1rem', marginBottom: 16 }}>➕ Nova Tarefa</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <input
          type="text"
          placeholder="Descrição da tarefa"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          style={inputStyle}
        />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            style={inputStyle}
          >
            <option value="">Matéria...</option>
            {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
          </select>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            style={inputStyle}
          />
        </div>
        <button
          onClick={handleSubmit}
          style={{
            padding: 12, borderRadius: 10, border: 'none',
            background: 'var(--accent)', color: 'white',
            fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: '0.9rem', cursor: 'pointer',
          }}
        >
          📋 Publicar tarefa para a turma
        </button>
      </div>
    </div>
  )
}
