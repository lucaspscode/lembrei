'use client'
// src/app/page.tsx

import { useAuth } from '@/lib/auth-context'
import LoginPage from '@/components/ui/LoginPage'
import AlunoDashboard from '@/components/aluno/AlunoDashboard'
import ProfessorDashboard from '@/components/professor/ProfessorDashboard'

export default function Home() {
  const { user } = useAuth()

  if (!user) return <LoginPage />
  if (user.role === 'professor') return <ProfessorDashboard />
  return <AlunoDashboard />
}
