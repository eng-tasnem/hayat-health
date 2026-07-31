import { createContext, useContext, useState, ReactNode } from 'react'
import type { UserProfile, MacroResult, Goal } from '../types'

interface ProfileContextValue {
  profile: UserProfile | null
  setProfile: (p: UserProfile) => void
  macros: MacroResult | null
  setMacros: (m: MacroResult) => void
  clearProfile: () => void
}

const ProfileContext = createContext<ProfileContextValue | undefined>(undefined)

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfileState] = useState<UserProfile | null>(null)
  const [macros, setMacrosState] = useState<MacroResult | null>(null)

  const setProfile = (p: UserProfile) => setProfileState(p)
  const setMacros = (m: MacroResult) => setMacrosState(m)
  const clearProfile = () => {
    setProfileState(null)
    setMacrosState(null)
  }

  return (
    <ProfileContext.Provider value={{ profile, setProfile, macros, setMacros, clearProfile }}>
      {children}
    </ProfileContext.Provider>
  )
}

export function useProfile() {
  const ctx = useContext(ProfileContext)
  if (!ctx) throw new Error('useProfile must be used within ProfileProvider')
  return ctx
}

export function calculateMacros(
  gender: 'male' | 'female',
  weight: number,
  height: number,
  age: number,
  goal: Goal,
  activity: 'sedentary' | 'light' | 'moderate' | 'active',
): MacroResult {
  const bmr =
    gender === 'male'
      ? 10 * weight + 6.25 * height - 5 * age + 5
      : 10 * weight + 6.25 * height - 5 * age - 161

  const activityFactor = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
  }[activity]

  const tdee = bmr * activityFactor

  const goalAdjustment: Record<Goal, number> = {
    weight_loss: -500,
    fat_burn: -300,
    muscle_building: 300,
    general_fitness: 0,
  }

  const targetCalories = Math.round(tdee + goalAdjustment[goal])

  const ratios: Record<Goal, { p: number; c: number; f: number }> = {
    weight_loss: { p: 0.35, c: 0.35, f: 0.3 },
    fat_burn: { p: 0.4, c: 0.3, f: 0.3 },
    muscle_building: { p: 0.3, c: 0.45, f: 0.25 },
    general_fitness: { p: 0.3, c: 0.4, f: 0.3 },
  }

  const r = ratios[goal]
  const protein = Math.round((targetCalories * r.p) / 4)
  const carbs = Math.round((targetCalories * r.c) / 4)
  const fats = Math.round((targetCalories * r.f) / 9)

  return { bmr: Math.round(bmr), tdee: Math.round(tdee), targetCalories, protein, carbs, fats }
}
