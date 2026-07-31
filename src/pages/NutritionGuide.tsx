import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  BookOpen,
  Check,
  X,
  Heart,
  Droplet,
  Activity,
  HeartPulse,
  Baby,
  Bone,
  PersonStanding,
  Lightbulb,
} from 'lucide-react'
import { supabase } from '../lib/supabase'
import type { MedicalTip, HealthCondition } from '../types'
import { CONDITION_LABELS } from '../types'
import { PageTransition, FadeIn } from '../components/Animations'

const ALL_CONDITIONS: HealthCondition[] = [
  'healthy',
  'diabetes',
  'pressure',
  'heart',
  'pregnant',
  'osteoporosis',
  'spine',
]

const CONDITION_ICONS: Record<HealthCondition, typeof Heart> = {
  healthy: Heart,
  diabetes: Droplet,
  pressure: Activity,
  heart: HeartPulse,
  pregnant: Baby,
  osteoporosis: Bone,
  spine: PersonStanding,
}

export default function NutritionGuide() {
  const [tips, setTips] = useState<MedicalTip[]>([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<HealthCondition>('diabetes')

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from('medical_tips').select('*')
      setTips(data ?? [])
      setLoading(false)
    })()
  }, [])

  const current = tips.find((t) => t.condition === selected)

  if (loading) {
    return (
      <div className="flex items-center justify-center py-32">
        <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <PageTransition>
      <div className="max-w-5xl mx-auto px-4 md:px-margin-desktop py-10">
        <div className="text-center mb-10">
          <span className="inline-flex w-14 h-14 rounded-2xl bg-primary text-on-primary items-center justify-center mb-4">
            <BookOpen className="w-7 h-7" />
          </span>
          <h1 className="text-3xl font-bold text-on-surface">دليل التغذية والأمراض</h1>
          <p className="text-on-surface-variant mt-2">ماذا تأكل وعن ماذا تمتنع حسب حالتك الصحية</p>
        </div>

        {/* Interactive condition selector */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {ALL_CONDITIONS.map((c) => {
            const Icon = CONDITION_ICONS[c]
            const active = selected === c
            return (
              <motion.button
                key={c}
                onClick={() => setSelected(c)}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border-2 transition-all ${
                  active
                    ? 'border-primary bg-primary/5 text-primary'
                    : 'border-outline-variant text-on-surface-variant hover:border-outline bg-surface-container-lowest'
                }`}
              >
                <Icon className="w-4 h-4" />
                {CONDITION_LABELS[c]}
              </motion.button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          {current && (
            <motion.div
              key={selected}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="grid md:grid-cols-2 gap-gutter"
            >
              {/* Recommended */}
              <div className="card p-6 border-t-4 border-t-primary">
                <div className="flex items-center gap-2 mb-5">
                  <span className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    <Check className="w-5 h-5" />
                  </span>
                  <h2 className="text-xl font-bold text-on-surface">أطعمة موصى بها</h2>
                </div>
                <div className="space-y-2.5">
                  {current.recommended.map((r, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-primary/5"
                    >
                      <span className="w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-sm font-medium text-on-surface">{r}</span>
                    </motion.div>
                  ))}
                  {current.recommended.length === 0 && (
                    <p className="text-sm text-on-surface-variant">لا توجد توصيات مسجلة</p>
                  )}
                </div>
              </div>

              {/* Forbidden */}
              <div className="card p-6 border-t-4 border-t-error">
                <div className="flex items-center gap-2 mb-5">
                  <span className="w-10 h-10 rounded-xl bg-error/10 text-error flex items-center justify-center">
                    <X className="w-5 h-5" />
                  </span>
                  <h2 className="text-xl font-bold text-on-surface">أطعمة ممنوعة</h2>
                </div>
                <div className="space-y-2.5">
                  {current.forbidden.map((f, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-error/5"
                    >
                      <span className="w-6 h-6 rounded-full bg-error text-on-error flex items-center justify-center shrink-0">
                        <X className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-sm font-medium text-on-surface">{f}</span>
                    </motion.div>
                  ))}
                  {current.forbidden.length === 0 && (
                    <p className="text-sm text-on-surface-variant">لا توجد ممنوعات مسجلة</p>
                  )}
                </div>
              </div>

              {/* Advice */}
              {current.advice && (
                <div className="md:col-span-2 card p-6 bg-gradient-to-bl from-secondary/5 to-surface border-r-4 border-r-secondary">
                  <div className="flex items-start gap-3">
                    <span className="w-10 h-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                      <Lightbulb className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="font-bold text-on-surface mb-1">نصيحة طبية</h3>
                      <p className="text-on-surface-variant leading-relaxed">{current.advice}</p>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {!current && (
          <p className="text-center text-on-surface-variant py-12">لا توجد بيانات لهذه الحالة بعد.</p>
        )}
      </div>
    </PageTransition>
  )
}
