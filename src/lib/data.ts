// src/lib/data.ts
import { Task, Subject, Notification, Student, Grade } from '@/types'

export const SUBJECTS_ALUNO: Subject[] = [
  { id: 'mat', name: 'Matemática',  emoji: '➗', gradientFrom: '#dbeafe', gradientTo: '#ede9fe', progress: 80, status: 'disponivel', isFavorite: false, endDate: '04/07' },
  { id: 'por', name: 'Português',   emoji: '📖', gradientFrom: '#fef3c7', gradientTo: '#fce7f3', progress: 92, status: 'disponivel', isFavorite: false, endDate: '04/07' },
  { id: 'his', name: 'História',    emoji: '🌍', gradientFrom: '#d1fae5', gradientTo: '#dbeafe', progress: 75, status: 'disponivel', isFavorite: false, endDate: '04/07' },
  { id: 'cie', name: 'Ciências',    emoji: '🔬', gradientFrom: '#fce7f3', gradientTo: '#d1fae5', progress: 88, status: 'disponivel', isFavorite: false, endDate: '04/07' },
  { id: 'geo', name: 'Geografia',   emoji: '🗺️', gradientFrom: '#fef3c7', gradientTo: '#d1fae5', progress: 65, status: 'disponivel', isFavorite: false, endDate: '04/07' },
  { id: 'art', name: 'Arte',        emoji: '🎨', gradientFrom: '#ede9fe', gradientTo: '#fce7f3', progress: 0,  status: 'em-breve',  isFavorite: false, startDate: '01/08' },
]

export const SUBJECTS_PROF: Subject[] = [
  { id: 'mat', name: 'Matemática',  emoji: '➗', gradientFrom: '#dbeafe', gradientTo: '#ede9fe', progress: 80, status: 'disponivel', isFavorite: false, endDate: '04/07', studentCount: 10, classAvg: 7.8 },
  { id: 'por', name: 'Português',   emoji: '📖', gradientFrom: '#fef3c7', gradientTo: '#fce7f3', progress: 92, status: 'disponivel', isFavorite: false, endDate: '04/07', studentCount: 10, classAvg: 8.2 },
  { id: 'his', name: 'História',    emoji: '🌍', gradientFrom: '#d1fae5', gradientTo: '#dbeafe', progress: 75, status: 'disponivel', isFavorite: false, endDate: '04/07', studentCount: 10, classAvg: 7.5 },
  { id: 'cie', name: 'Ciências',    emoji: '🔬', gradientFrom: '#fce7f3', gradientTo: '#d1fae5', progress: 80, status: 'disponivel', isFavorite: false, endDate: '04/07', studentCount: 10, classAvg: 8.1 },
  { id: 'geo', name: 'Geografia',   emoji: '🗺️', gradientFrom: '#fef3c7', gradientTo: '#d1fae5', progress: 55, status: 'disponivel', isFavorite: false, endDate: '04/07', studentCount: 10, classAvg: 6.5 },
  { id: 'art', name: 'Arte',        emoji: '🎨', gradientFrom: '#ede9fe', gradientTo: '#fce7f3', progress: 0,  status: 'em-breve',  isFavorite: false, startDate: '01/08', studentCount: 10 },
]

export const TASKS: Task[] = [
  { id: '1', name: 'Lista de exercícios — Cap. 7', subject: 'Matemática', dueDate: 'Amanhã', done: false, urgent: true },
  { id: '2', name: 'Redação — Meio Ambiente',       subject: 'Português',  dueDate: '31/mar', done: false },
  { id: '3', name: 'Trabalho sobre Egito Antigo',   subject: 'História',   dueDate: '02/abr', done: false },
  { id: '4', name: 'Relatório de laboratório',      subject: 'Ciências',   dueDate: '28/mar', done: true },
  { id: '5', name: 'Mapa do Brasil — regiões',      subject: 'Geografia',  dueDate: '25/mar', done: true },
]

export const NOTIFICATIONS: Notification[] = [
  { id: '1', title: 'Prova de Matemática',       subtitle: 'Confirmada para 31/03 — Cap. 5 a 8', time: 'agora',   type: 'warn', icon: '⚠️' },
  { id: '2', title: 'Reunião de pais',            subtitle: 'Sexta-feira 04/04 às 19h na escola',  time: '2h',      type: 'info', icon: 'ℹ️' },
  { id: '3', title: 'Nota lançada — Ciências',   subtitle: 'Sua nota foi 8,5 · Parabéns!',        time: 'ontem',   type: 'ok',   icon: '✅' },
]

export const STUDENTS: Student[] = [
  { id: '1',  name: 'Maria Alves',   initials: 'MA', gradientFrom: '#4f46e5', gradientTo: '#10b981', avg: 8.4 },
  { id: '2',  name: 'João Silva',    initials: 'JS', gradientFrom: '#f59e0b', gradientTo: '#ef4444', avg: 7.1 },
  { id: '3',  name: 'Ana Costa',     initials: 'AC', gradientFrom: '#10b981', gradientTo: '#3b82f6', avg: 9.0 },
  { id: '4',  name: 'Pedro Souza',   initials: 'PS', gradientFrom: '#8b5cf6', gradientTo: '#ec4899', avg: 5.8 },
  { id: '5',  name: 'Luiza Ramos',   initials: 'LR', gradientFrom: '#06b6d4', gradientTo: '#6366f1', avg: 8.9 },
  { id: '6',  name: 'Carlos Neto',   initials: 'CN', gradientFrom: '#f97316', gradientTo: '#fbbf24', avg: 7.5 },
  { id: '7',  name: 'Beatriz Lima',  initials: 'BL', gradientFrom: '#ec4899', gradientTo: '#8b5cf6', avg: 9.2 },
  { id: '8',  name: 'Rafael Dias',   initials: 'RD', gradientFrom: '#14b8a6', gradientTo: '#0ea5e9', avg: 5.5 },
  { id: '9',  name: 'Fernanda Melo', initials: 'FM', gradientFrom: '#a3e635', gradientTo: '#16a34a', avg: 7.8 },
  { id: '10', name: 'Thiago Cruz',   initials: 'TC', gradientFrom: '#fb923c', gradientTo: '#dc2626', avg: 6.9 },
]

export const GRADES: Grade[] = STUDENTS.map(s => ({ studentName: s.name, value: s.avg }))

export const CALENDAR_EVENTS = [5, 12, 17, 20, 28, 31]
export const CALENDAR_TODAY = 28
export const CALENDAR_FIRST_DAY = 6 // Saturday offset for March 2025
