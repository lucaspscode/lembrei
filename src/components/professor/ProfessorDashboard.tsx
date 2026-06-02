'use client'
// src/components/professor/ProfessorDashboard.tsx

import { useAuth } from '@/lib/auth-context'
import { useToast } from '@/hooks/useToast'
import Topbar from '@/components/ui/Topbar'
import Toast from '@/components/ui/Toast'
import StatCard from '@/components/ui/StatCard'
import SubjectGrid from '@/components/ui/SubjectGrid'
import StudentGrid from '@/components/professor/StudentGrid'
import GradeInput from '@/components/professor/GradeInput'
import NewTaskForm from '@/components/professor/NewTaskForm'
import SendNoticeForm from '@/components/professor/SendNoticeForm'
import { SUBJECTS_PROF } from '@/lib/data'
import { StatCard as StatCardType } from '@/types'

const stats: StatCardType[] = [
  { label: 'Alunos na turma', value: '10',  sub: '6º ano B',         color: 'green' },
  { label: 'Média da turma',  value: '7,8', sub: '1º bimestre',      color: 'blue'  },
  { label: 'Tarefas ativas',  value: '3',   sub: 'esta semana',      color: 'amber' },
  { label: 'Em atenção',      value: '2',   sub: 'abaixo de 6,0',    color: 'red'   },
]

export default function ProfessorDashboard() {
  const { user } = useAuth()
  const { message, showToast } = useToast()

  if (!user) return null

  return (
    <>
      <Topbar />
      <Toast message={message} />

      <div style={{ maxWidth: 960, margin: '0 auto', padding: '24px 16px 40px' }}>
        {/* Greeting */}
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 900 }}>
            Olá, Prof. {user.name.split(' ')[0]}! 👩‍🏫
          </h1>
          <p style={{ color: 'var(--muted)', fontSize: '0.95rem', marginTop: 2 }}>
            Sexta-feira, 28 de março de 2025 · 6º ano B
          </p>
        </div>

        {/* Subjects */}
        <SubjectGrid subjects={SUBJECTS_PROF} showClassInfo />

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 24 }}>
          {stats.map((s) => <StatCard key={s.label} {...s} />)}
        </div>

        {/* Main grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          {/* Student grid — full width */}
          <div style={{ background: 'var(--card)', borderRadius: 'var(--radius)', padding: 20, boxShadow: 'var(--shadow)', gridColumn: '1 / -1' }}>
            <StudentGrid />
          </div>

          {/* Grade input */}
          <div style={{ background: 'var(--card)', borderRadius: 'var(--radius)', padding: 20, boxShadow: 'var(--shadow)' }}>
            <GradeInput onSave={() => showToast('Notas salvas!')} />
          </div>

          {/* New task */}
          <div style={{ background: 'var(--card)', borderRadius: 'var(--radius)', padding: 20, boxShadow: 'var(--shadow)' }}>
            <NewTaskForm onPublish={(desc) => showToast(`Tarefa "${desc}" publicada!`)} />
          </div>

          {/* Send notice — full width */}
          <div style={{ background: 'var(--card)', borderRadius: 'var(--radius)', padding: 20, boxShadow: 'var(--shadow)', gridColumn: '1 / -1' }}>
            <SendNoticeForm
              onSend={(channel) =>
                showToast(channel === 'app' ? 'Aviso enviado!' : 'Enviado via WhatsApp! (em breve)')
              }
            />
          </div>
        </div>
      </div>
    </>
  )
}
