import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  Dumbbell,
  Salad,
  Bone,
  User,
  Flame,
  Beef,
  Wheat,
  Droplet,
  Clock,
  Repeat,
  ChevronLeft,
  Scale,
  Ruler,
  Calendar,
  Target,
  Plus,
  Bell,
  MessageSquare,
  Sparkles,
  Check,
} from 'lucide-react'
import { useProfile } from '../context/ProfileContext'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../lib/supabase'
import type { Food, Exercise, HealthCondition } from '../types'
import { GOAL_LABELS, CONDITION_LABELS, CATEGORY_LABELS } from '../types'
import { PageTransition, FadeIn, StaggerContainer, StaggerItem } from '../components/Animations'
import { markMessageRead } from '../services/auth'
import { currentTier } from '../config/features'

export default function Dashboard() {
  const navigate = useNavigate()
  const { profile, macros } = useProfile()
  const { messages, refreshMessages } = useAuth()
  const [foods, setFoods] = useState<Food[]>([])
  const [exercises, setExercises] = useState<Exercise[]>([])
  const [loading, setLoading] = useState(true)
  const [waterCups, setWaterCups] = useState(0)

  useEffect(() => {
    if (!profile) {
      navigate('/onboarding')
      return
    }
    (async () => {
      const [{ data: f }, { data: e }] = await Promise.all([
        supabase.from('foods').select('*'),
        supabase.from('exercises').select('*'),
      ])
      setFoods(f ?? [])
      setExercises(e ?? [])
      setLoading(false)
    })()
  }, [profile, navigate])

  if (!profile) return null

  const userConditions = profile.conditions

  // Filter foods suitable for user's conditions, exclude bad ones
  const safeFoods = foods.filter((f) => {
    if (userConditions.includes('healthy') && userConditions.length === 1) return true
    const suitable = userConditions.some((c) => f.suitable_conditions?.includes(c as string))
    const avoid = userConditions.some((c) => f.avoid_conditions?.includes(c))
    return suitable && !avoid
  })

  const proteinFoods = safeFoods.filter((f) => f.category === 'بروتين')
  const fruitFoods = safeFoods.filter((f) => f.category === 'فواكه')
  const nutFoods = safeFoods.filter((f) => f.category === 'مكسرات')
  const otherFoods = safeFoods.filter((f) => !['بروتين', 'فواكه', 'مكسرات'].includes(f.category))

  // Filter exercises: match gender, conditions, goal
  const userExercises = exercises.filter((ex) => {
    const genderMatch = ex.gender === 'both' || ex.gender === profile.gender
    const condMatch = ex.target_conditions.length === 0 || ex.target_conditions.some((c) => userConditions.includes(c as HealthCondition))
    const goalMatch = !ex.goal || ex.goal === profile.goal
    return genderMatch && condMatch && goalMatch
  })

  const physioExercises = userExercises.filter((ex) => ex.category === 'physiotherapy')
  const regularExercises = userExercises.filter((ex) => ex.category !== 'physiotherapy')

  if (loading) {
    return (
      <div className="flex items-center justify-center py-32">
        <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
      </div>
    )
  }

  // Calorie ring values
  const targetCal = macros?.targetCalories ?? 2000
  const consumed = Math.round(targetCal * 0.37)
  const remaining = targetCal - consumed
  const circumference = 2 * Math.PI * 80
  const consumedPercent = consumed / targetCal
  const dashOffset = circumference * (1 - consumedPercent)

  return (
    <PageTransition>
      <div className="max-w-container-max mx-auto px-4 md:px-margin-desktop py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <span className="w-14 h-14 rounded-2xl bg-primary text-on-primary flex items-center justify-center">
              <LayoutDashboard className="w-7 h-7" />
            </span>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-on-surface">
                مرحباً{profile.name ? `، ${profile.name}` : ''}!
              </h1>
              <p className="text-on-surface-variant text-sm">ملخصك اليومي المخصص</p>
            </div>
          </div>
          <button onClick={() => navigate('/onboarding')} className="btn-outline text-sm">
            تعديل البيانات
          </button>
        </div>

        {/* Free tier banner */}
        {currentTier() === 'free' && (
          <FadeIn>
            <div className="mb-6 bg-secondary/10 border border-secondary/20 rounded-xl p-4 flex items-center gap-3">
              <span className="w-10 h-10 rounded-lg bg-secondary/20 text-secondary flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" />
              </span>
              <div className="flex-1">
                <p className="text-sm font-medium text-on-surface">
                  أنت على الخطة المجانية - التتبع الأساسي مفعل
                </p>
                <p className="text-xs text-on-surface-variant">
                  ميزات متقدمة مثل مسح صور الوجبات والإشعارات المباشرة متاحة في الخطة المدفوعة
                </p>
              </div>
            </div>
          </FadeIn>
        )}

        {/* Admin messages */}
        {messages.length > 0 && (
          <FadeIn delay={0.1}>
            <div className="mb-6 card p-5">
              <div className="flex items-center gap-2 mb-3">
                <Bell className="w-5 h-5 text-primary" />
                <h3 className="font-bold text-on-surface">رسائل وتنبيهات من المدير</h3>
                <span className="chip text-xs bg-primary/10 text-primary">{messages.filter(m => !m.read).length} جديد</span>
              </div>
              <div className="space-y-2">
                {messages.slice(0, 3).map((msg) => (
                  <div
                    key={msg.id}
                    className={`p-3 rounded-xl flex items-start gap-2 ${msg.read ? 'bg-surface-container-low' : 'bg-primary/5 border border-primary/20'}`}
                  >
                    <MessageSquare className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm text-on-surface">{msg.text}</p>
                      <p className="text-xs text-on-surface-variant mt-1">
                        {new Date(msg.createdAt).toLocaleDateString('ar-EG', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                    {!msg.read && (
                      <button
                        onClick={() => { markMessageRead(msg.id); refreshMessages() }}
                        className="text-xs text-primary hover:underline shrink-0"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        )}

        {/* Profile summary chips */}
        <StaggerContainer>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
            <StaggerItem><StatChip icon={User} label="الجنس" value={profile.gender === 'male' ? 'ذكر' : 'أنثى'} /></StaggerItem>
            <StaggerItem><StatChip icon={Calendar} label="العمر" value={`${profile.age} سنة`} /></StaggerItem>
            <StaggerItem><StatChip icon={Scale} label="الوزن" value={`${profile.weight} كجم`} /></StaggerItem>
            <StaggerItem><StatChip icon={Ruler} label="الطول" value={`${profile.height} سم`} /></StaggerItem>
            <StaggerItem><StatChip icon={Target} label="الهدف" value={GOAL_LABELS[profile.goal]} /></StaggerItem>
            <StaggerItem><StatChip icon={Flame} label="الحالة" value={userConditions.map((c) => CONDITION_LABELS[c as keyof typeof CONDITION_LABELS]).join('، ')} /></StaggerItem>
          </div>
        </StaggerContainer>

        {/* Calorie ring + quick stats bento */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-8">
          <FadeIn className="md:col-span-8">
            <div className="card p-6 flex flex-col md:flex-row-reverse items-center gap-8">
              {/* Calorie ring */}
              <div className="relative w-48 h-48 shrink-0">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="96" cy="96" r="80" fill="none" stroke="#e1e3e4" strokeWidth="12" />
                  <motion.circle
                    cx="96" cy="96" r="80" fill="none" stroke="#0f5238" strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset: dashOffset }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-bold text-primary">{remaining}</span>
                  <span className="text-caption-sm text-on-surface-variant">سعرة متبقية</span>
                </div>
              </div>
              <div className="flex-1 w-full space-y-4">
                <h2 className="font-bold text-on-surface">ملخص السعرات اليومي</h2>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <p className="text-caption-sm text-on-surface-variant mb-1">المستهلك</p>
                    <p className="font-bold text-secondary">{consumed}</p>
                  </div>
                  <div className="text-center border-x border-outline-variant/30">
                    <p className="text-caption-sm text-on-surface-variant mb-1">الهدف</p>
                    <p className="font-bold text-on-surface">{targetCal}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-caption-sm text-on-surface-variant mb-1">محروق</p>
                    <p className="font-bold text-error">320</p>
                  </div>
                </div>
                {/* Protein progress */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-on-surface-variant">البروتين (65/{macros?.protein ?? 0} جم)</span>
                    <span className="font-bold text-primary">{Math.round((65 / (macros?.protein ?? 1)) * 100)}%</span>
                  </div>
                  <div className="h-2 bg-surface-container-highest rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-primary rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min((65 / (macros?.protein ?? 1)) * 100, 100)}%` }}
                      transition={{ duration: 1.2, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Quick stats */}
          <div className="md:col-span-4 grid grid-rows-2 gap-4">
            <FadeIn delay={0.1}>
              <div className="bg-secondary-container rounded-xl p-5 flex items-center justify-between h-full">
                <div>
                  <p className="text-on-secondary-container/70 text-sm">نشاط اليوم</p>
                  <p className="text-2xl font-bold text-on-secondary-container">45 دقيقة</p>
                </div>
                <div className="bg-white/40 p-3 rounded-full">
                  <Flame className="w-7 h-7 text-on-secondary-container" />
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="bg-tertiary-fixed rounded-xl p-5 flex items-center justify-between h-full">
                <div>
                  <p className="text-on-tertiary-fixed-variant text-sm">وزن الجسم</p>
                  <p className="text-2xl font-bold text-on-tertiary-fixed">{profile.weight} كجم</p>
                </div>
                <div className="bg-white/40 p-3 rounded-full">
                  <Scale className="w-7 h-7 text-on-tertiary-fixed" />
                </div>
              </div>
            </FadeIn>
          </div>
        </div>

        {/* Main grid: meal plan + exercises */}
        <div className="grid lg:grid-cols-2 gap-gutter">
          {/* Meal plan */}
          <section>
            <div className="flex items-center gap-3 mb-5">
              <span className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <Salad className="w-6 h-6" />
              </span>
              <div>
                <h2 className="text-xl font-bold text-on-surface">خطة الوجبات لليوم</h2>
                <p className="text-sm text-on-surface-variant">مناسبة لحالتك الصحية وأهدافك</p>
              </div>
            </div>
            <div className="space-y-4">
              <MealCard title="الإفطار" foods={[...proteinFoods.slice(0, 1), ...fruitFoods.slice(0, 1), ...otherFoods.slice(0, 1)]} />
              <MealCard title="الغداء" foods={[...proteinFoods.slice(1, 2), ...otherFoods.slice(1, 3)]} />
              <MealCard title="سناك" foods={[...nutFoods.slice(0, 1), ...fruitFoods.slice(1, 2)]} />
              <MealCard title="العشاء" foods={[...proteinFoods.slice(0, 1), ...otherFoods.slice(0, 2)]} />
            </div>
            {safeFoods.length === 0 && (
              <p className="text-sm text-on-surface-variant mt-4">لا توجد أطعمة مخصصة متاحة حالياً.</p>
            )}
          </section>

          {/* Exercise plan */}
          <section>
            <div className="flex items-center gap-3 mb-5">
              <span className="w-11 h-11 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center">
                <Dumbbell className="w-6 h-6" />
              </span>
              <div>
                <h2 className="text-xl font-bold text-on-surface">جدول تمارينك المخصص</h2>
                <p className="text-sm text-on-surface-variant">
                  {profile.gender === 'female' ? 'تمارين مصممة للإناث' : 'تمارين مصممة للذكور'}
                </p>
              </div>
            </div>

            {regularExercises.length > 0 && (
              <div className="space-y-3 mb-6">
                {regularExercises.map((ex, i) => (
                  <ExerciseCard key={ex.id} ex={ex} index={i} />
                ))}
              </div>
            )}

            {physioExercises.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-3 mt-6">
                  <Bone className="w-5 h-5 text-tertiary" />
                  <h3 className="font-bold text-on-surface">وحدات العلاج الطبيعي</h3>
                </div>
                <div className="space-y-3">
                  {physioExercises.map((ex, i) => (
                    <ExerciseCard key={ex.id} ex={ex} physio index={i} />
                  ))}
                </div>
              </div>
            )}

            {userExercises.length === 0 && (
              <p className="text-sm text-on-surface-variant">لا توجد تمارين مخصصة متاحة حالياً.</p>
            )}
          </section>
        </div>

        {/* Water intake card */}
        <FadeIn delay={0.3}>
          <div className="mt-8 bg-primary-container text-on-primary-container rounded-xl p-6 overflow-hidden relative">
            <div className="relative z-10 flex items-center justify-between">
              <div>
                <h4 className="font-bold mb-1">استهلاك المياه</h4>
                <p className="text-3xl font-bold">{(waterCups * 0.25).toFixed(2)} <span className="text-lg">لتر</span></p>
                <p className="text-sm opacity-80 mb-4">الهدف: 3.0 لتر</p>
                <button
                  onClick={() => setWaterCups((c) => c + 1)}
                  className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg text-sm transition-colors flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  إضافة كوب
                </button>
              </div>
              <Droplet className="w-24 h-24 text-white opacity-10" />
            </div>
          </div>
        </FadeIn>

        <div className="mt-10 text-center">
          <button onClick={() => navigate('/nutrition-guide')} className="bg-secondary text-on-secondary rounded-full px-6 py-3 font-medium flex items-center gap-2 mx-auto hover:opacity-90 active:scale-95 transition-all">
            دليل التغذية لحالتك
            <ChevronLeft className="w-5 h-5" />
          </button>
        </div>
      </div>
    </PageTransition>
  )
}

function StatChip({ icon: Icon, label, value }: { icon: typeof User; label: string; value: string }) {
  return (
    <div className="card p-3 flex items-center gap-2.5">
      <span className="w-9 h-9 rounded-lg bg-surface-container text-on-surface-variant flex items-center justify-center shrink-0">
        <Icon className="w-4 h-4" />
      </span>
      <div className="min-w-0">
        <p className="text-[11px] text-on-surface-variant">{label}</p>
        <p className="text-sm font-bold text-on-surface truncate">{value}</p>
      </div>
    </div>
  )
}

function MealCard({ title, foods }: { title: string; foods: Food[] }) {
  const totalCal = foods.reduce((s, f) => s + f.calories, 0)
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-4"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-primary" />
          <h3 className="font-bold text-on-surface">{title}</h3>
        </div>
        <span className="chip bg-primary/10 text-primary text-xs">{totalCal} سعرة</span>
      </div>
      {foods.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {foods.map((f, i) => (
            <span key={i} className="chip bg-surface-container text-on-surface-variant text-xs">
              {f.name}
              <span className="text-outline">· {f.calories} سعرة</span>
            </span>
          ))}
        </div>
      ) : (
        <p className="text-xs text-on-surface-variant">لا توجد عناصر متاحة</p>
      )}
    </motion.div>
  )
}

function ExerciseCard({ ex, physio, index }: { ex: Exercise; physio?: boolean; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className={`card p-4 ${physio ? 'border-r-4 border-r-tertiary' : ''}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-bold text-on-surface">{ex.name}</h3>
          <p className="text-sm text-on-surface-variant mt-1">{ex.description}</p>
        </div>
        <span className={`chip text-xs shrink-0 ${physio ? 'bg-tertiary/10 text-tertiary' : 'bg-secondary/10 text-secondary'}`}>
          {CATEGORY_LABELS[ex.category] ?? ex.category}
        </span>
      </div>
      <div className="flex flex-wrap gap-3 mt-3 text-xs text-on-surface-variant">
        {ex.sets > 0 && (
          <span className="flex items-center gap-1">
            <Repeat className="w-3.5 h-3.5" /> {ex.sets} مجموعات × {ex.reps} تكرار
          </span>
        )}
        {ex.duration_min > 0 && (
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> {ex.duration_min} دقيقة
          </span>
        )}
      </div>
    </motion.div>
  )
}
