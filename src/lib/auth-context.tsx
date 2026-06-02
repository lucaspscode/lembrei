'use client'
// src/lib/auth-context.tsx

import { createContext, useContext, useState, ReactNode } from 'react'
import { User, Role } from '@/types'

interface AuthContextValue {
  user: User | null
  login: (name: string, role: Role) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  const login = (name: string, role: Role) => {
    const initials = name
      .split(' ')
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase()
    setUser({ name, role, initials: initials || name.slice(0, 2).toUpperCase() })
  }

  const logout = () => setUser(null)

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
