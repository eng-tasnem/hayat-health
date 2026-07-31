import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import type { AuthUser, AdminMessage } from '../services/auth'
import {
  getSession,
  setSession,
  logout as logoutService,
  loginAdmin,
  login as loginService,
  getMessagesForUser,
} from '../services/auth'
import type { UserProfile } from '../types'

interface AuthContextValue {
  user: AuthUser | null
  isAdmin: boolean
  login: (name: string, phone: string, profile: UserProfile) => AuthUser
  adminLogin: (password: string) => boolean
  logout: () => void
  messages: AdminMessage[]
  refreshMessages: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [messages, setMessages] = useState<AdminMessage[]>([])

  useEffect(() => {
    const s = getSession()
    setUser(s)
    if (s) setMessages(getMessagesForUser(s.id))
  }, [])

  const refreshMessages = () => {
    if (user) setMessages(getMessagesForUser(user.id))
  }

  const login = (name: string, phone: string, profile: UserProfile) => {
    const u = loginService(name, phone, profile)
    setUser(u)
    setMessages(getMessagesForUser(u.id))
    return u
  }

  const adminLogin = (password: string) => {
    const ok = loginAdmin(password)
    if (ok) {
      const s = getSession()
      setUser(s)
    }
    return ok
  }

  const logout = () => {
    logoutService()
    setUser(null)
    setMessages([])
  }

  return (
    <AuthContext.Provider
      value={{ user, isAdmin: user?.role === 'admin', login, adminLogin, logout, messages, refreshMessages }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
