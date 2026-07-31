export const ENABLE_PAID_FEATURES =
  (import.meta.env.VITE_ENABLE_PAID_FEATURES as string | undefined) === 'true'

export type FeatureTier = 'free' | 'pro'

export interface FeatureFlags {
  aiMealScanner: boolean
  pushNotifications: boolean
  aiMealPlans: boolean
  cloudSync: boolean
  advancedAnalytics: boolean
}

export const FREE_FLAGS: FeatureFlags = {
  aiMealScanner: false,
  pushNotifications: false,
  aiMealPlans: false,
  cloudSync: false,
  advancedAnalytics: false,
}

export const PRO_FLAGS: FeatureFlags = {
  aiMealScanner: true,
  pushNotifications: true,
  aiMealPlans: true,
  cloudSync: true,
  advancedAnalytics: true,
}

export function currentFlags(): FeatureFlags {
  return ENABLE_PAID_FEATURES ? PRO_FLAGS : FREE_FLAGS
}

export function currentTier(): FeatureTier {
  return ENABLE_PAID_FEATURES ? 'pro' : 'free'
}
