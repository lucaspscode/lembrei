'use client'
// src/components/aluno/AlunoDashboard.tsx

import { useAuth } from '@/lib/auth-context'
import { useToast } from '@/hooks/useToast'
import Topbar from '@/components/ui/Topbar'
import Toast from '@/components/ui/Toast'
import StatCard from '@/components/ui/StatCard'
import SubjectGrid from '@/components/ui/SubjectGrid'
import Calendar from '@/components/ui/Calendar'
import TaskList from '@/components/aluno/TaskList'
import GradeReport from '@/components/aluno/GradeReport'
import NotificationList from '@/components/aluno/NotificationList'
import WppBanner from '@/components/ui/WppBanner'
import { SUBJECTS_ALUNO } from '@/lib/data'
import { StatCard as StatCardType } from '@/types'

const stats: StatCardType[] = [
  { label: 'Tarefas pendentes', value: '3', sub: 'de 5 esta semana', color: 'blue' },
  { label: 'Média geral',       value: '8,4', sub: '↑ vs bimestre ant.', color: 'green' },
  { label: 'Próxima prova',     value: '3d',  sub: 'Matemática — 31/mar', color: 'amber' },
  { label: 'Avisos novos',      value: '2',   sub: 'da escola hoje', color: 'red' },
]

export default function AlunoDashboard() {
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
            Oi, {user.name.split(' ')[0]}! 👋
          </h1>
          <p style={{ color: 'var(--muted)', fontSize: '0.95rem', marginTop: 2 }}>
            Sexta-feira, 28 de março de 2025 · 6º ano B
          </p>
        </div>

        {/* Subjects */}
        <SubjectGrid subjects={SUBJECTS_ALUNO} />

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 24 }}>
          {stats.map((s) => <StatCard key={s.label} {...s} />)}
        </div>

        {/* WhatsApp banner */}
        <WppBanner onConnect={() => showToast('WhatsApp em breve!')} />

        {/* Main grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          {/* Tasks */}
          <div style={{ background: 'var(--card)', borderRadius: 'var(--radius)', padding: 20, boxShadow: 'var(--shadow)' }}>
            <TaskList />
          </div>

          {/* Boletim + Calendar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ background: 'var(--card)', borderRadius: 'var(--radius)', padding: 20, boxShadow: 'var(--shadow)' }}>
              <GradeReport />
            </div>
            <div style={{ background: 'var(--card)', borderRadius: 'var(--radius)', padding: 20, boxShadow: 'var(--shadow)' }}>
              <Calendar />
            </div>
          </div>

          {/* Notifications — full width */}
          <div style={{ background: 'var(--card)', borderRadius: 'var(--radius)', padding: 20, boxShadow: 'var(--shadow)', gridColumn: '1 / -1' }}>
            <NotificationList />
          </div>
        </div>
      </div>
    </>
  )
}
