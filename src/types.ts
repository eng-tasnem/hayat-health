export type Gender = 'male' | 'female'
export type Goal = 'weight_loss' | 'fat_burn' | 'muscle_building' | 'general_fitness'
export type HealthCondition =
  | 'healthy'
  | 'diabetes'
  | 'pressure'
  | 'heart'
  | 'pregnant'
  | 'osteoporosis'
  | 'spine'

export interface UserProfile {
  name: string
  gender: Gender
  age: number
  weight: number
  height: number
  goal: Goal
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active'
  conditions: HealthCondition[]
}

export interface MacroResult {
  bmr: number
  tdee: number
  targetCalories: number
  protein: number
  carbs: number
  fats: number
}

export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snacks'

export interface Food {
  id: string
  name: string
  category: string
  meal_type: MealType
  calories: number
  protein_g: number
  carbs_g: number
  fats_g: number
  description: string
  image_url: string
  suitable_conditions: string[]
  avoid_conditions: string[]
}

export const MEAL_TYPE_LABELS: Record<MealType, string> = {
  breakfast: 'فطور',
  lunch: 'غداء',
  dinner: 'عشاء',
  snacks: 'وجبة خفيفة',
}

export interface Exercise {
  id: string
  name: string
  gender: string
  category: string
  goal: string
  target_conditions: string[]
  sets: number
  reps: number
  duration_min: number
  description: string
}

export interface MedicalTip {
  id: string
  condition: string
  recommended: string[]
  forbidden: string[]
  advice: string
}

export const GOAL_LABELS: Record<Goal, string> = {
  weight_loss: 'خسارة الوزن',
  fat_burn: 'حرق الدهون',
  muscle_building: 'بناء العضلات',
  general_fitness: 'تحسين اللياقة العامة',
}

export const GOAL_DESCRIPTIONS: Record<Goal, string> = {
  weight_loss: 'التركيز على حرق السعرات الحرارية واتباع نظام غذائي متوازن للوصول للوزن المثالي.',
  fat_burn: 'تمارين عالية الكثافة تستهدف إذابة الدهون مع الحفاظ على النسيج العضلي.',
  muscle_building: 'برامج تدريب القوة ونظام غذائي غني بالبروتين لزيادة الكتلة العضلية والقوة.',
  general_fitness: 'تحسين صحة القلب، المرونة، ومستوى الطاقة اليومي لحياة أكثر حيوية.',
}

export const CONDITION_LABELS: Record<HealthCondition, string> = {
  healthy: 'صحة جيدة',
  diabetes: 'السكري',
  pressure: 'ارتفاع ضغط الدم',
  heart: 'أمراض القلب',
  pregnant: 'الحمل',
  osteoporosis: 'هشاشة العظام',
  spine: 'مشاكل العمود الفقري',
}

export const CATEGORY_LABELS: Record<string, string> = {
  strength: 'تمارين قوة',
  cardio: 'تمارين هوائية',
  physiotherapy: 'علاج طبيعي',
  flexibility: 'مرونة وإطالة',
}
