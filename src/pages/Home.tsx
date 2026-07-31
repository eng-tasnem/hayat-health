import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Heart,
  Dumbbell,
  Bone,
  Salad,
  Calculator,
  ChevronLeft,
  Activity,
  Apple,
  Target,
  Sparkles,
  Flame,
  Beef,
  Wheat,
  Droplet,
  User,
  Phone,
  Instagram,
  Users,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react'
import { calculateMacros, useProfile } from '../context/ProfileContext'
import type { Goal, UserProfile } from '../types'
import { GOAL_LABELS } from '../types'
import { PageTransition, FadeIn, StaggerContainer, StaggerItem } from '../components/Animations'

export default function Home() {
  const navigate = useNavigate()
  const { setProfile, setMacros } = useProfile()

  const [gender, setGender] = useState<'male' | 'female'>('male')
  const [age, setAge] = useState(28)
  const [weight, setWeight] = useState(75)
  const [height, setHeight] = useState(175)
  const [goal, setGoal] = useState<Goal>('fat_burn')
  const [activity, setActivity] = useState<'sedentary' | 'light' | 'moderate' | 'active'>('moderate')

  const result = useMemo(
    () => calculateMacros(gender, weight, height, age, goal, activity),
    [gender, weight, height, age, goal, activity],
  )

  const handleStart = () => {
    const profile: UserProfile = {
      name: '',
      gender,
      age,
      weight,
      height,
      goal,
      activityLevel: activity,
      conditions: ['healthy'],
    }
    setProfile(profile)
    setMacros(result)
    navigate('/onboarding')
  }

  const services = [
    { icon: Salad, title: 'تغذية صحية', desc: 'خطط غذائية مخصصة تناسب حالتك الصحية وأهدافك', bg: 'bg-primary/10', color: 'text-primary' },
    { icon: Dumbbell, title: 'تدريب رياضي', desc: 'تمارين مخصصة للرجال والنساء حسب الهدف البدني', bg: 'bg-secondary/10', color: 'text-secondary' },
    { icon: Bone, title: 'علاج طبيعي', desc: 'وحدات علاج فيزيائي للعمود الفقري وهشاشة العظام', bg: 'bg-tertiary/10', color: 'text-tertiary' },
    { icon: Heart, title: 'استشارات طبية', desc: 'نصائح طبية لكل حالة من السكري إلى القلب', bg: 'bg-error/10', color: 'text-error' },
  ]

  const stats = [
    { icon: Users, value: '+500', label: 'عميل سعيد', color: 'text-primary' },
    { icon: ShieldCheck, value: '7', label: 'حالات صحية مغطاة', color: 'text-secondary' },
    { icon: Apple, value: '+19', label: 'وجبة صحية موثقة', color: 'text-tertiary' },
    { icon: TrendingUp, value: '95%', label: 'نسبة رضا العملاء', color: 'text-primary' },
  ]

  const conditions = [
    { label: 'السكري', icon: '🩺' },
    { label: 'ضغط الدم', icon: '💓' },
    { label: 'أمراض القلب', icon: '❤️' },
    { label: 'الحمل', icon: '🤰' },
    { label: 'هشاشة العظام', icon: '🦴' },
    { label: 'العمود الفقري', icon: '🧍' },
    { label: 'صحة جيدة', icon: '✨' },
  ]

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-bl from-primary/8 via-surface to-secondary/8">
        <div className="absolute top-0 left-0 w-80 h-80 bg-primary/12 rounded-full blur-3xl -translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/12 rounded-full blur-3xl translate-x-1/4 translate-y-1/4" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-tertiary/8 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />

        <div className="relative max-w-container-max mx-auto px-4 md:px-margin-desktop py-16 md:py-28 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-7">
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-1.5 chip bg-secondary-container/50 text-secondary"
            >
              <Sparkles className="w-4 h-4" />
              صحتك تبدأ من هنا
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-on-surface leading-[1.15]"
            >
              مركز متكامل للتغذية
              <span className="block text-primary mt-2">والتدريب والعلاج الطبيعي</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-on-surface-variant leading-relaxed max-w-xl"
            >
              نقدم لك خططاً غذائية وتمارين رياضية مخصصة تناسب حالتك الصحية وأهدافك، مع
              وحدات علاج طبيعي متخصصة لمرضى العمود الفقري وهشاشة العظام والسكري.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-3"
            >
              <button onClick={handleStart} className="btn-primary text-base px-8 py-3.5">
                ابدأ رحلتك الصحية
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button onClick={() => navigate('/food-catalog')} className="btn-outline text-base px-8 py-3.5">
                تصفح كتالوج الأطعمة
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex items-center gap-6 pt-2 text-sm text-on-surface-variant"
            >
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-primary" />
                خطط مخصصة لكل حالة
              </div>
              <div className="flex items-center gap-2">
                <Apple className="w-5 h-5 text-secondary" />
                تغذية علمية
              </div>
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5 text-tertiary" />
                أهداف واقعية
              </div>
            </motion.div>
          </div>

          {/* Live Calorie Calculator */}
          <FadeIn delay={0.3}>
            <div className="card p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-12 h-12 rounded-xl bg-primary text-on-primary flex items-center justify-center">
                  <Calculator className="w-6 h-6" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-on-surface">حاسبة السعرات والماكروز</h3>
                  <p className="text-sm text-on-surface-variant">تتحدث فوراً مع كل تغيير</p>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-on-surface-variant mb-2">الجنس</label>
                  <div className="grid grid-cols-2 gap-2">
                    {(['male', 'female'] as const).map((g) => (
                      <button
                        key={g}
                        onClick={() => setGender(g)}
                        className={`py-2.5 rounded-xl text-sm font-medium border-2 transition-all flex items-center justify-center gap-2 ${
                          gender === g
                            ? 'border-primary bg-primary/5 text-primary'
                            : 'border-outline-variant text-on-surface-variant hover:border-outline'
                        }`}
                      >
                        <User className="w-4 h-4" />
                        {g === 'male' ? 'ذكر' : 'أنثى'}
                      </button>
                    ))}
                  </div>
                </div>

                <RangeInput label="العمر" value={age} min={15} max={80} unit="سنة" onChange={setAge} />
                <RangeInput label="الوزن" value={weight} min={40} max={150} unit="كجم" onChange={setWeight} />
                <RangeInput label="الطول" value={height} min={140} max={210} unit="سم" onChange={setHeight} />

                <div>
                  <label className="block text-sm font-medium text-on-surface-variant mb-2">الهدف</label>
                  <select value={goal} onChange={(e) => setGoal(e.target.value as Goal)} className="input-field">
                    {Object.entries(GOAL_LABELS).map(([k, v]) => (
                      <option key={k} value={k}>{v}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-on-surface-variant mb-2">مستوى النشاط</label>
                  <select
                    value={activity}
                    onChange={(e) => setActivity(e.target.value as typeof activity)}
                    className="input-field"
                  >
                    <option value="sedentary">خامل (بدون رياضة)</option>
                    <option value="light">خفيف (1-3 مرات أسبوعياً)</option>
                    <option value="moderate">معتدل (3-5 مرات أسبوعياً)</option>
                    <option value="active">نشط (6-7 مرات أسبوعياً)</option>
                  </select>
                </div>
              </div>

              {/* Live result */}
              <motion.div
                key={result.targetCalories}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="mt-6 p-5 rounded-xl bg-gradient-to-bl from-primary/5 to-secondary/5 border border-primary/10"
              >
                <p className="text-center text-sm text-on-surface-variant mb-1">احتياجك اليومي من السعرات</p>
                <p className="text-center font-display text-4xl font-extrabold text-primary mb-4">
                  {result.targetCalories}
                  <span className="text-lg font-medium text-on-surface-variant"> سعرة</span>
                </p>
                <div className="grid grid-cols-3 gap-3 text-center">
                  <MacroPill icon={Beef} label="بروتين" value={result.protein} color="text-primary" bg="bg-primary/10" />
                  <MacroPill icon={Wheat} label="كربوهيدرات" value={result.carbs} color="text-secondary" bg="bg-secondary/10" />
                  <MacroPill icon={Droplet} label="دهون" value={result.fats} color="text-tertiary" bg="bg-tertiary/10" />
                </div>
                <button onClick={handleStart} className="w-full mt-4 bg-secondary text-on-secondary rounded-full py-3 font-medium text-sm transition-all hover:opacity-90 active:scale-95 flex items-center justify-center gap-2">
                  متابعة لإنشاء خطتك الكاملة
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </motion.div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-surface-container-low border-y border-outline-variant/10">
        <div className="max-w-container-max mx-auto px-4 md:px-margin-desktop py-10">
          <StaggerContainer>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((s, i) => (
                <StaggerItem key={i}>
                  <div className="flex flex-col items-center text-center">
                    <s.icon className={`w-8 h-8 ${s.color} mb-2`} />
                    <p className="font-display text-2xl font-extrabold text-on-surface">{s.value}</p>
                    <p className="text-sm text-on-surface-variant">{s.label}</p>
                  </div>
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
        </div>
      </section>

      {/* Services Bento */}
      <section className="max-w-container-max mx-auto px-4 md:px-margin-desktop py-16">
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block chip bg-primary/10 text-primary mb-3"
          >
            خدماتنا
          </motion.span>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-on-surface mb-3">أقسام المركز</h2>
          <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">
            نقدم خدمات متكاملة تجمع بين التغذية والرياضة والعلاج الطبيعي في مكان واحد
          </p>
        </div>
        <StaggerContainer>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
            {services.map((s, i) => (
              <StaggerItem key={i}>
                <motion.div
                  whileHover={{ y: -6 }}
                  className="card p-7 group h-full"
                >
                  <div className={`w-16 h-16 rounded-2xl ${s.bg} ${s.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                    <s.icon className="w-8 h-8" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-on-surface mb-2">{s.title}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{s.desc}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </div>
        </StaggerContainer>
      </section>

      {/* Conditions we cover */}
      <section className="bg-surface-container-low py-16">
        <div className="max-w-container-max mx-auto px-4 md:px-margin-desktop">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-on-surface mb-3">حالات صحية نغطيها</h2>
            <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">
              نخصص خطتك الغذائية والرياضية بناءً على حالتك الصحية لضمان أفضل النتائج بأمان
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {conditions.map((c, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -3 }}
                className="flex items-center gap-2 bg-surface-container-lowest rounded-full px-5 py-3 border border-outline-variant/20 shadow-soft"
              >
                <span className="text-xl">{c.icon}</span>
                <span className="font-medium text-on-surface">{c.label}</span>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <button onClick={() => navigate('/nutrition-guide')} className="btn-outline">
              استعرض دليل التغذية لكل حالة
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary text-on-primary py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
        <div className="relative max-w-4xl mx-auto px-4 md:px-margin-desktop text-center">
          <h2 className="font-display text-3xl md:text-5xl font-extrabold mb-4">جاهز لبدء رحلتك الصحية؟</h2>
          <p className="text-primary-fixed-dim text-lg mb-8 max-w-2xl mx-auto">
            أنشئ ملفك الشخصي واحصل على خطة غذائية وتمارين مخصصة لحالتك الصحية وأهدافك خلال دقائق.
          </p>
          <button
            onClick={handleStart}
            className="bg-on-primary text-primary rounded-full px-10 py-4 font-bold text-lg hover:opacity-90 active:scale-95 transition-all inline-flex items-center gap-2 shadow-lg"
          >
            أنشئ ملفك الآن
            <ChevronLeft className="w-6 h-6" />
          </button>
        </div>
      </section>

      {/* Contact section */}
      <section className="max-w-container-max mx-auto px-4 md:px-margin-desktop py-16">
        <div className="grid md:grid-cols-2 gap-gutter items-center">
          <FadeIn>
            <div>
              <h2 className="font-display text-3xl font-extrabold text-on-surface mb-3">تواصل معنا</h2>
              <p className="text-lg text-on-surface-variant mb-6 leading-relaxed">
                هل لديك سؤال أو تحتاج استشارة؟ لا تتردد في التواصل معنا عبر الهاتف أو الإنستغرام.
              </p>
              <div className="space-y-4">
                <a
                  href="tel:+963954704316"
                  className="flex items-center gap-4 card p-4 hover:shadow-card transition-all group"
                  dir="ltr"
                >
                  <span className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
                    <Phone className="w-6 h-6" />
                  </span>
                  <div className="text-right">
                    <p className="text-sm text-on-surface-variant">اتصل بنا</p>
                    <p className="font-bold text-on-surface text-lg">+963 954 704 316</p>
                  </div>
                </a>
                <a
                  href="https://www.instagram.com/tasneemfiw?igsh=Nm44ZWZpenZjcGlz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 card p-4 hover:shadow-card transition-all group"
                >
                  <span className="w-12 h-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
                    <Instagram className="w-6 h-6" />
                  </span>
                  <div className="text-right">
                    <p className="text-sm text-on-surface-variant">تابعنا على إنستغرام</p>
                    <p className="font-bold text-on-surface text-lg">tasneemfiw@</p>
                  </div>
                </a>
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="card p-8 bg-gradient-to-bl from-primary/5 to-secondary/5">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-12 h-12 rounded-xl bg-primary text-on-primary flex items-center justify-center">
                  <Heart className="w-6 h-6" fill="white" />
                </span>
                <h3 className="font-display text-xl font-bold text-on-surface">مركز حيوية</h3>
              </div>
              <p className="text-on-surface-variant leading-relaxed mb-6">
                نحن هنا لدعمك في كل خطوة نحو حياة أكثر صحة وحيوية. فريقنا المتخصص جاهز لمساعدتك في تحقيق أهدافك.
              </p>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="font-display text-2xl font-extrabold text-primary">+500</p>
                  <p className="text-xs text-on-surface-variant">عميل</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-extrabold text-secondary">7</p>
                  <p className="text-xs text-on-surface-variant">حالات</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-extrabold text-tertiary">95%</p>
                  <p className="text-xs text-on-surface-variant">رضا</p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </PageTransition>
  )
}

function RangeInput({
  label,
  value,
  min,
  max,
  unit,
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  unit: string
  onChange: (v: number) => void
}) {
  return (
    <div>
      <div className="flex justify-between mb-1.5">
        <label className="text-sm font-medium text-on-surface-variant">{label}</label>
        <span className="text-sm font-bold text-primary">{value} {unit}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(+e.target.value)}
        className="w-full"
      />
    </div>
  )
}

function MacroPill({
  icon: Icon,
  label,
  value,
  color,
  bg,
}: {
  icon: typeof Beef
  label: string
  value: number
  color: string
  bg: string
}) {
  return (
    <div className={`${bg} rounded-xl p-3`}>
      <Icon className={`w-5 h-5 mx-auto mb-1 ${color}`} />
      <p className={`font-display text-lg font-bold ${color}`}>{value}جم</p>
      <p className="text-xs text-on-surface-variant">{label}</p>
    </div>
  )
}
