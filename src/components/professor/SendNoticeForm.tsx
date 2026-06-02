'use client'
// src/components/professor/SendNoticeForm.tsx

import { useState } from 'react'

interface SendNoticeFormProps {
  onSend: (channel: 'app' | 'whatsapp') => void
}

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '10px 14px', borderRadius: 10,
  border: '2px solid var(--border)', fontFamily: 'Nunito, sans-serif',
  fontSize: '0.88rem', outline: 'none',
}

export default function SendNoticeForm({ onSend }: SendNoticeFormProps) {
  const [audience, setAudience] = useState('Para toda a turma')
  const [title, setTitle] = useState('')
  const [message, setMessage] = useState('')

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <div style={{ fontWeight: 800, fontSize: '1rem' }}>📢 Enviar Aviso</div>
        <span style={{ fontSize: '0.72rem', fontWeight: 700, padding: '3px 9px', borderRadius: 99, background: '#d1fae5', color: '#065f46' }}>
          + WhatsApp
        </span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <select value={audience} onChange={(e) => setAudience(e.target.value)} style={inputStyle}>
          <option>Para toda a turma</option>
          <option>Só para os responsáveis</option>
          <option>Só para os alunos</option>
        </select>
        <input
          type="text"
          placeholder="Título do aviso"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={inputStyle}
        />
        <textarea
          placeholder="Mensagem..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={{ ...inputStyle, resize: 'vertical', minHeight: 80 }}
        />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <button
            onClick={() => onSend('app')}
            style={{
              padding: 12, borderRadius: 10, border: 'none',
              background: 'var(--accent)', color: 'white',
              fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: '0.9rem', cursor: 'pointer',
            }}
          >
            📨 Enviar no app
          </button>
          <button
            onClick={() => onSend('whatsapp')}
            style={{
              padding: 12, borderRadius: 10, border: 'none',
              background: '#25d366', color: 'white',
              fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: '0.9rem', cursor: 'pointer',
            }}
          >
            💬 WhatsApp
          </button>
        </div>
      </div>
    </div>
  )
}
