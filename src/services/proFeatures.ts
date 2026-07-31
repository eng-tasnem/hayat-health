import { ENABLE_PAID_FEATURES } from '../config/features'

export interface ProFeatureService {
  scanMealImage(image: File): Promise<{ calories: number; protein: number; carbs: number; fats: number }>
  sendPushNotification(userId: string, title: string, body: string): Promise<void>
  generateAiMealPlan(conditions: string[], goal: string): Promise<string[]>
}

/**
 * Stub implementation of pro features.
 * When ENABLE_PAID_FEATURES is true, swap these stubs for real Supabase / external API calls.
 * The signatures stay the same so the rest of the app does not change.
 */
export const proFeatures: ProFeatureService = {
  async scanMealImage(_image: File) {
    if (!ENABLE_PAID_FEATURES) {
      throw new Error('ميزة مسح صور الوجبات متاحة في الخطة المدفوعة فقط')
    }
    throw new Error('قيد التطوير - سيتم ربطه بخدمة الذكاء الاصطناعي عند تفعيل الخطة المدفوعة')
  },

  async sendPushNotification(_userId: string, _title: string, _body: string) {
    if (!ENABLE_PAID_FEATURES) {
      throw new Error('الإشعارات المباشرة متاحة في الخطة المدفوعة فقط')
    }
    throw new Error('قيد التطوير - سيتم ربطه بخدمة الإشعارات عند تفعيل الخطة المدفوعة')
  },

  async generateAiMealPlan(_conditions: string[], _goal: string) {
    if (!ENABLE_PAID_FEATURES) {
      throw new Error('توليد الخطط بالذكاء الاصطناعي متاح في الخطة المدفوعة فقط')
    }
    throw new Error('قيد التطوير - سيتم ربطه بخدمة الذكاء الاصطناعي عند تفعيل الخطة المدفوعة')
  },
}
