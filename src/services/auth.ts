import type { UserProfile, HealthCondition, Goal, Gender } from '../types'

export type Role = 'admin' | 'user'

export interface AuthUser {
  id: string
  name: string
  phone: string
  role: Role
  profile?: UserProfile
  createdAt: string
}

export interface AdminMessage {
  id: string
  userId: string
  text: string
  createdAt: string
  read: boolean
}

const USERS_KEY = 'hayat_users'
const SESSION_KEY = 'hayat_session'
const MESSAGES_KEY = 'hayat_messages'

const ADMIN_PASSWORD = 'admin123'

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function writeJSON(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value))
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
}

/* ---------- Users ---------- */

export function getAllUsers(): AuthUser[] {
  return readJSON<AuthUser[]>(USERS_KEY, [])
}

export function saveUser(user: AuthUser) {
  const users = getAllUsers()
  const idx = users.findIndex((u) => u.id === user.id)
  if (idx >= 0) users[idx] = user
  else users.push(user)
  writeJSON(USERS_KEY, users)
}

export function deleteUser(id: string) {
  writeJSON(
    USERS_KEY,
    getAllUsers().filter((u) => u.id !== id),
  )
  writeJSON(
    MESSAGES_KEY,
    getMessages().filter((m) => m.userId !== id),
  )
}

export function getUserById(id: string): AuthUser | undefined {
  return getAllUsers().find((u) => u.id === id)
}

/* ---------- Session ---------- */

export function getSession(): AuthUser | null {
  return readJSON<AuthUser | null>(SESSION_KEY, null)
}

export function setSession(user: AuthUser | null) {
  if (user) writeJSON(SESSION_KEY, user)
  else localStorage.removeItem(SESSION_KEY)
}

export function login(name: string, phone: string, profile: UserProfile): AuthUser {
  const existing = getAllUsers().find((u) => u.phone === phone)
  const user: AuthUser =
    existing ?? { id: uid(), name, phone, role: 'user', profile, createdAt: new Date().toISOString() }
  if (existing) {
    existing.name = name
    existing.profile = profile
    saveUser(existing)
  } else {
    saveUser(user)
  }
  setSession(user)
  return user
}

export function logout() {
  setSession(null)
}

export function loginAdmin(password: string): boolean {
  if (password !== ADMIN_PASSWORD) return false
  const admin: AuthUser = {
    id: 'admin',
    name: 'المدير',
    phone: '',
    role: 'admin',
    createdAt: new Date().toISOString(),
  }
  setSession(admin)
  return true
}

/* ---------- Messages ---------- */

export function getMessages(): AdminMessage[] {
  return readJSON<AdminMessage[]>(MESSAGES_KEY, [])
}

export function getMessagesForUser(userId: string): AdminMessage[] {
  return getMessages()
    .filter((m) => m.userId === userId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

export function sendMessage(userId: string, text: string) {
  const msg: AdminMessage = {
    id: uid(),
    userId,
    text,
    createdAt: new Date().toISOString(),
    read: false,
  }
  const all = getMessages()
  all.push(msg)
  writeJSON(MESSAGES_KEY, all)
}

export function markMessageRead(id: string) {
  const all = getMessages()
  const m = all.find((x) => x.id === id)
  if (m) m.read = true
  writeJSON(MESSAGES_KEY, all)
}

/* ---------- Helpers ---------- */

export function filterUsersByCondition(users: AuthUser[], condition: HealthCondition | 'all'): AuthUser[] {
  if (condition === 'all') return users
  return users.filter((u) => u.profile?.conditions?.includes(condition))
}

export function userGoalLabel(goal: Goal | undefined): string {
  if (!goal) return 'غير محدد'
  const labels: Record<Goal, string> = {
    weight_loss: 'خسارة الوزن',
    fat_burn: 'حرق الدهون',
    muscle_building: 'بناء العضلات',
    general_fitness: 'لياقة عامة',
  }
  return labels[goal]
}

export function userConditionLabels(conditions: HealthCondition[] | undefined): string {
  if (!conditions || conditions.length === 0) return 'غير محدد'
  const labels: Record<HealthCondition, string> = {
    healthy: 'صحة جيدة',
    diabetes: 'السكري',
    pressure: 'ضغط الدم',
    heart: 'أمراض القلب',
    pregnant: 'حمل',
    osteoporosis: 'هشاشة العظام',
    spine: 'العمود الفقري',
  }
  return conditions.map((c) => labels[c]).join('، ')
}
