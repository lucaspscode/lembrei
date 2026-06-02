// src/types/index.ts

export type Role = 'aluno' | 'professor'

export interface User {
  name: string
  role: Role
  initials: string
}

export interface Task {
  id: string
  name: string
  subject: string
  dueDate: string
  done: boolean
  urgent?: boolean
}

export interface Subject {
  id: string
  name: string
  emoji: string
  gradientFrom: string
  gradientTo: string
  progress: number // 0-100
  status: 'disponivel' | 'em-breve'
  isFavorite: boolean
  endDate?: string
  startDate?: string
  // professor only
  studentCount?: number
  classAvg?: number
}

export interface Grade {
  studentName: string
  value: number
}

export interface Notification {
  id: string
  title: string
  subtitle: string
  time: string
  type: 'warn' | 'info' | 'ok'
  icon: string
}

export interface Student {
  id: string
  name: string
  initials: string
  gradientFrom: string
  gradientTo: string
  avg: number
}

export interface StatCard {
  label: string
  value: string
  sub: string
  color: 'blue' | 'green' | 'amber' | 'red'
}
