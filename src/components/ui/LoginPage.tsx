'use client'
// src/components/ui/LoginPage.tsx

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { Role } from '@/types'

export default function LoginPage() {
  const { login } = useAuth()
  const [role, setRole] = useState<Role>('aluno')
  const [name, setName] = useState('')

  const handleLogin = () => {
    if (!name.trim()) {
      alert('Digite seu nome de usuário!')
      return
    }
    login(name.trim(), role)
  }

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #10b981 100%)', padding: 20,
    }}>
      <div style={{
        background: 'white', borderRadius: 24, padding: '40px 36px',
        width: '100%', maxWidth: 380, boxShadow: '0 20px 60px rgba(0,0,0,0.18)',
      }}>
        <div style={{ fontWeight: 900, fontSize: '1.8rem', color: 'var(--accent)', textAlign: 'center', marginBottom: 4 }}>
          lembrei<span style={{ color: 'var(--accent2)' }}>+</span>
        </div>
        <div style={{ textAlign: 'center', color: 'var(--muted)', fontSize: '0.88rem', marginBottom: 28 }}>
          Plataforma escolar de acompanhamento
        </div>

        {/* Role tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
          {(['aluno', 'professor'] as Role[]).map((r) => (
            <button
              key={r}
              onClick={() => setRole(r)}
              style={{
                flex: 1, padding: 10, borderRadius: 10,
                border: `2px solid ${role === r ? 'var(--accent)' : 'var(--border)'}`,
                fontWeight: 800, fontSize: '0.85rem', cursor: 'pointer', textAlign: 'center',
                background: role === r ? '#ede9fe' : 'white',
                color: role === r ? 'var(--accent)' : 'var(--muted)',
                fontFamily: 'Nunito, sans-serif',
              }}
            >
              {r === 'aluno' ? '👦 Sou aluno' : '👩‍🏫 Sou professor'}
            </button>
          ))}
        </div>

        {/* Name field */}
        <div style={{ marginBottom: 16 }}>
          <label style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--muted)', display: 'block', marginBottom: 6 }}>
            Nome de usuário
          </label>
          <input
            type="text"
            placeholder="seu.nome"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
            style={{
              width: '100%', padding: '12px 14px', borderRadius: 10,
              border: '2px solid var(--border)', fontFamily: 'Nunito, sans-serif',
              fontSize: '0.9rem', outline: 'none',
            }}
          />
        </div>

        {/* Password field */}
        <div style={{ marginBottom: 16 }}>
          <label style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--muted)', display: 'block', marginBottom: 6 }}>
            Senha
          </label>
          <input
            type="password"
            placeholder="••••••"
            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
            style={{
              width: '100%', padding: '12px 14px', borderRadius: 10,
              border: '2px solid var(--border)', fontFamily: 'Nunito, sans-serif',
              fontSize: '0.9rem', outline: 'none',
            }}
          />
        </div>

        <button
          onClick={handleLogin}
          style={{
            width: '100%', padding: 14, borderRadius: 12, border: 'none',
            background: 'var(--accent)', color: 'white', fontFamily: 'Nunito, sans-serif',
            fontWeight: 900, fontSize: '1rem', cursor: 'pointer', marginTop: 8,
          }}
        >
          Entrar
        </button>
        <div style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--muted)', marginTop: 16 }}>
          Protótipo — qualquer senha funciona
        </div>
      </div>
    </div>
  )
}
