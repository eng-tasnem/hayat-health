import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  User,
  ChevronLeft,
  Check,
  Heart,
  Droplet,
  Activity,
  HeartPulse,
  Baby,
  Bone,
  PersonStanding,
  Scale,
  Flame,
  Dumbbell,
  HeartPulse as EcgHeart,
  Info,
  Lock,
} from 'lucide-react'
import { useProfile, calculateMacros } from '../context/ProfileContext'
import type { Gender, Goal, HealthCondition, UserProfile } from '../types'
import { GOAL_LABELS, GOAL_DESCRIPTIONS, CONDITION_LABELS } from '../types'
import { PageTransition } from '../components/Animations'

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

const GOAL_ICONS: Record<Goal, typeof Scale> = {
  weight_loss: Scale,
  fat_burn: Flame,
  muscle_building: Dumbbell,
  general_fitness: EcgHeart,
}

export default function Onboarding() {
  const navigate = useNavigate()
  const { profile, setProfile, setMacros } = useProfile()

  const [step, setStep] = useState(0)
  const [name, setName] = useState(profile?.name ?? '')
  const [gender, setGender] = useState<Gender>(profile?.gender ?? 'male')
  const [age, setAge] = useState(profile?.age ?? 28)
  const [weight, setWeight] = useState(profile?.weight ?? 75)
  const [height, setHeight] = useState(profile?.height ?? 175)
  const [goal, setGoal] = useState<Goal>(profile?.goal ?? 'fat_burn')
  const [activity, setActivity] = useState<UserProfile['activityLevel']>(profile?.activityLevel ?? 'moderate')
  const [conditions, setConditions] = useState<HealthCondition[]>(profile?.conditions ?? ['healthy'])

  const steps = ['بياناتك الأساسية', 'هدفك الصحية', 'حالاتك الصحية']
  const progress = ((step + 1) / steps.length) * 100

  const toggleCondition = (c: HealthCondition) => {
    setConditions((prev) => {
      if (c === 'healthy') return ['healthy']
      const without = prev.filter((x) => x !== 'healthy')
      return prev.includes(c) ? without.filter((x) => x !== c) : [...without, c]
    })
  }

  const next = () => setStep((s) => Math.min(s + 1, steps.length - 1))
  const back = () => setStep((s) => Math.max(s - 1, 0))

  const finish = () => {
    const p: UserProfile = { name, gender, age, weight, height, goal, activityLevel: activity, conditions }
    setProfile(p)
    setMacros(calculateMacros(gender, weight, height, age, goal, activity))
    navigate('/dashboard')
  }

  return (
    <PageTransition>
      <div className="max-w-2xl mx-auto px-4 md:px-margin-desktop py-10">
        {/* Progress */}
        <div className="mb-10">
          <div className="flex justify-between items-center mb-3">
            <span className="font-label-md text-primary">الخطوة {step + 1} من {steps.length}</span>
            <span className="font-label-md text-outline">{Math.round(progress)}%</span>
          </div>
          <div className="h-2 bg-secondary-container/30 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-primary rounded-full"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
            />
          </div>
        </div>

        <div className="card p-6 md:p-8 min-h-[420px]">
          <AnimatePresence mode="wait">
            {/* Step 0: Identity */}
            {step === 0 && (
              <motion.div
                key="step-0"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div>
                  <h1 className="text-2xl font-bold text-on-surface mb-2">أهلاً بك في حيوية</h1>
                  <p className="text-on-surface-variant">لنبدأ بتصميم برنامجك. أخبرنا عن نفسك.</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-on-surface-variant mb-2">الاسم (اختياري)</label>
                  <input value={name} onChange={(e) => setName(e.target.value)} placeholder="أدخل اسمك" className="input-field" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-on-surface-variant mb-2">الجنس</label>
                  <div className="grid grid-cols-2 gap-3">
                    {(['male', 'female'] as const).map((g) => (
                      <button
                        key={g}
                        onClick={() => setGender(g)}
                        className={`py-4 rounded-xl text-sm font-bold border-2 transition-all flex flex-col items-center gap-2 ${
                          gender === g
                            ? 'border-primary bg-primary/5 text-primary'
                            : 'border-outline-variant text-on-surface-variant hover:border-outline'
                        }`}
                      >
                        <User className="w-6 h-6" />
                        {g === 'male' ? 'ذكر' : 'أنثى'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-on-surface-variant mb-2">العمر</label>
                    <input type="number" value={age} onChange={(e) => setAge(+e.target.value)} className="input-field text-center" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-on-surface-variant mb-2">الوزن (كجم)</label>
                    <input type="number" value={weight} onChange={(e) => setWeight(+e.target.value)} className="input-field text-center" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-on-surface-variant mb-2">الطول (سم)</label>
                    <input type="number" value={height} onChange={(e) => setHeight(+e.target.value)} className="input-field text-center" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-on-surface-variant mb-2">مستوى النشاط</label>
                  <select value={activity} onChange={(e) => setActivity(e.target.value as UserProfile['activityLevel'])} className="input-field">
                    <option value="sedentary">خامل (بدون رياضة)</option>
                    <option value="light">خفيف (1-3 مرات أسبوعياً)</option>
                    <option value="moderate">معتدل (3-5 مرات أسبوعياً)</option>
                    <option value="active">نشط (6-7 مرات أسبوعياً)</option>
                  </select>
                </div>
              </motion.div>
            )}

            {/* Step 1: Goal */}
            {step === 1 && (
              <motion.div
                key="step-1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div>
                  <h1 className="text-2xl font-bold text-on-surface mb-2">ما هو هدفك الأساسي؟</h1>
                  <p className="text-on-surface-variant">اختر المسار الذي ترغب في التركيز عليه حالياً.</p>
                </div>
                <div className="space-y-4">
                  {(Object.entries(GOAL_LABELS) as [Goal, string][]).map(([k, l]) => {
                    const Icon = GOAL_ICONS[k]
                    const active = goal === k
                    return (
                      <motion.button
                        key={k}
                        onClick={() => setGoal(k)}
                        whileTap={{ scale: 0.98 }}
                        className={`w-full p-5 rounded-xl border-2 transition-all flex items-center justify-between text-right ${
                          active
                            ? 'border-primary bg-primary/5 shadow-soft'
                            : 'border-outline-variant hover:border-primary/50 bg-surface-container-lowest'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                            active ? 'bg-primary text-on-primary' : 'bg-primary/10 text-primary'
                          }`}>
                            <Icon className="w-6 h-6" />
                          </div>
                          <div>
                            <h3 className="font-bold text-on-surface">{l}</h3>
                            <p className="text-sm text-on-surface-variant">{GOAL_DESCRIPTIONS[k]}</p>
                          </div>
                        </div>
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                          active ? 'border-primary bg-primary' : 'border-outline-variant'
                        }`}>
                          {active && <Check className="w-4 h-4 text-on-primary" />}
                        </div>
                      </motion.button>
                    )
                  })}
                </div>
              </motion.div>
            )}

            {/* Step 2: Conditions */}
            {step === 2 && (
              <motion.div
                key="step-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div>
                  <h1 className="text-2xl font-bold text-on-surface mb-2">هل لديك أي حالات صحية؟</h1>
                  <p className="text-on-surface-variant">سلامتك أولويتنا. حدد أي حالات تحتاج لعناية خاصة.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ALL_CONDITIONS.map((c) => {
                    const Icon = CONDITION_ICONS[c]
                    const active = conditions.includes(c)
                    return (
                      <motion.button
                        key={c}
                        onClick={() => toggleCondition(c)}
                        whileTap={{ scale: 0.97 }}
                        className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all text-right ${
                          active
                            ? 'border-primary bg-primary/5'
                            : 'border-outline-variant hover:border-primary/50'
                        }`}
                      >
                        <span className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          active ? 'bg-primary text-on-primary' : 'bg-secondary-container text-on-secondary-container'
                        }`}>
                          <Icon className="w-5 h-5" />
                        </span>
                        <span className="font-medium text-sm text-on-surface flex-1">{CONDITION_LABELS[c]}</span>
                        {active && <Check className="w-5 h-5 text-primary" />}
                      </motion.button>
                    )
                  })}
                </div>
                <div className="bg-error-container p-4 rounded-xl flex gap-3 items-start">
                  <Info className="w-5 h-5 text-on-error-container shrink-0" />
                  <p className="text-sm text-on-error-container">تنبيه: المعلومات المقدمة تساعدنا في تحسين التوصيات، لكنها لا تغني عن استشارة الطبيب المختص.</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Nav */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-outline-variant/10">
            <button
              onClick={back}
              disabled={step === 0}
              className="px-6 py-3 rounded-full font-medium border-2 border-primary text-primary transition-all hover:bg-primary/5 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              السابق
            </button>
            {step < steps.length - 1 ? (
              <button onClick={next} className="btn-primary">
                التالي
                <ChevronLeft className="w-5 h-5" />
              </button>
            ) : (
              <button onClick={finish} className="btn-primary">
                بدء رحلتي
                <Check className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 mt-6 opacity-60">
          <Lock className="w-4 h-4" />
          <span className="text-caption-sm text-on-surface-variant">بياناتك الصحية محمية ومشفرة بالكامل</span>
        </div>
      </div>
    </PageTransition>
  )
}
