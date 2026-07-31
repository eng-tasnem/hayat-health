import { useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Plus,
  Save,
  Edit2,
  Trash2,
  Eye,
  EyeOff,
  Dumbbell,
  Salad,
  BookOpen,
  Check,
  X,
  Filter,
  Download,
  RefreshCw,
  Lock,
  LogOut,
  Users,
  Send,
  Search,
  Phone,
  MessageSquare,
} from 'lucide-react'
import { supabase } from '../lib/supabase'
import type { Food, Exercise, MedicalTip, MealType } from '../types'
import { MEAL_TYPE_LABELS } from '../types'
import { PageTransition, FadeIn } from '../components/Animations'
import {
  getAllUsers,
  sendMessage,
  filterUsersByCondition,
  userGoalLabel,
  userConditionLabels,
  type AuthUser,
} from '../services/auth'
import type { HealthCondition } from '../types'
import { CONDITION_LABELS } from '../types'

type TabType = 'foods' | 'exercises' | 'tips' | 'users'

const ADMIN_PASSWORD = 'admin123'

export default function Admin() {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem('admin_authed') === 'true')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem('admin_authed', 'true')
      setAuthed(true)
      setError(false)
    } else {
      setError(true)
    }
  }

  const handleLogout = () => {
    sessionStorage.removeItem('admin_authed')
    setAuthed(false)
    setPassword('')
  }

  if (!authed) {
    return (
      <PageTransition>
        <div className="flex items-center justify-center min-h-[70vh] px-4">
          <FadeIn>
            <div className="card p-8 w-full max-w-md">
              <div className="flex flex-col items-center text-center mb-8">
                <span className="w-16 h-16 rounded-2xl bg-primary text-on-primary flex items-center justify-center mb-4">
                  <Lock className="w-8 h-8" />
                </span>
                <h1 className="text-2xl font-bold text-on-surface mb-1">لوحة الإدارة</h1>
                <p className="text-sm text-on-surface-variant">هذه المنطقة مخصصة للمدير فقط. أدخل كلمة المرور للمتابعة.</p>
              </div>
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-on-surface-variant mb-1.5">كلمة المرور</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setError(false) }}
                    placeholder="••••••••"
                    className={`input-field text-center tracking-widest ${error ? 'border-error ring-2 ring-error/20' : ''}`}
                    autoFocus
                  />
                  {error && <p className="text-sm text-error mt-2">كلمة المرور غير صحيحة</p>}
                </div>
                <button type="submit" className="btn-primary w-full">
                  <Lock className="w-4 h-4" />
                  دخول
                </button>
              </form>
              <p className="text-xs text-outline text-center mt-6">للمدير: كلمة المرور الافتراضية هي admin123</p>
            </div>
          </FadeIn>
        </div>
      </PageTransition>
    )
  }

  return (
    <AdminPanel onLogout={handleLogout} />
  )
}

function AdminPanel({ onLogout }: { onLogout: () => void }) {
  const [tab, setTab] = useState<TabType>('foods')
  const [foods, setFoods] = useState<Food[]>([])
  const [exercises, setExercises] = useState<Exercise[]>([])
  const [tips, setTips] = useState<MedicalTip[]>([])
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState<string | null>(null)

  const showToast = (msg: string) => {
    setToast(msg)
    setTimeout(() => setToast(null), 2500)
  }

  const loadAll = useCallback(async () => {
    const [{ data: f }, { data: e }, { data: t }] = await Promise.all([
      supabase.from('foods').select('*').order('created_at', { ascending: false }),
      supabase.from('exercises').select('*').order('created_at', { ascending: false }),
      supabase.from('medical_tips').select('*').order('created_at', { ascending: false }),
    ])
    setFoods(f ?? [])
    setExercises(e ?? [])
    setTips(t ?? [])
    setLoading(false)
  }, [])

  useEffect(() => {
    loadAll()
  }, [loadAll])

  const tabs = [
    { id: 'foods' as const, label: 'الوجبات', icon: Salad, count: foods.length },
    { id: 'exercises' as const, label: 'التمارين', icon: Dumbbell, count: exercises.length },
    { id: 'tips' as const, label: 'النصائح الطبية', icon: BookOpen, count: tips.length },
    { id: 'users' as const, label: 'المستخدمون', icon: Users, count: getAllUsers().filter(u => u.role === 'user').length },
  ]

  return (
    <PageTransition>
      <div className="max-w-container-max mx-auto px-4 md:px-margin-desktop py-8">
        {/* Header */}
        <div className="flex justify-between items-end mb-8">
          <div className="text-right">
            <h2 className="text-3xl font-bold text-primary">إدارة المحتوى</h2>
            <p className="text-on-surface-variant mt-1">أضف وتحكم في الوجبات والتمارين والنصائح الطبية المتاحة في المنصة.</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={loadAll} className="btn-outline text-sm">
              <RefreshCw className="w-4 h-4" />
              تحديث
            </button>
            <button onClick={onLogout} className="btn-outline text-sm border-error/30 text-error hover:border-error">
              <LogOut className="w-4 h-4" />
              خروج
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 border-b border-outline-variant/20">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-5 py-3 font-medium text-sm transition-all border-b-2 -mb-px ${
                tab === t.id
                  ? 'border-primary text-primary'
                  : 'border-transparent text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <t.icon className="w-4 h-4" />
              {t.label}
              <span className={`chip text-xs ${tab === t.id ? 'bg-primary/10 text-primary' : 'bg-surface-container text-on-surface-variant'}`}>
                {t.count}
              </span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {tab === 'foods' && <FoodAdmin foods={foods} setFoods={setFoods} showToast={showToast} loading={loading} />}
            {tab === 'exercises' && <ExerciseAdmin exercises={exercises} setExercises={setExercises} showToast={showToast} loading={loading} />}
            {tab === 'tips' && <TipsAdmin tips={tips} setTips={setTips} showToast={showToast} loading={loading} />}
            {tab === 'users' && <UsersAdmin showToast={showToast} />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-primary text-on-primary px-6 py-3 rounded-full shadow-lg z-50 flex items-center gap-2"
          >
            <Check className="w-5 h-5" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  )
}

// ============ Food Admin ============
function FoodAdmin({
  foods,
  setFoods,
  showToast,
  loading,
}: {
  foods: Food[]
  setFoods: (f: Food[]) => void
  showToast: (m: string) => void
  loading: boolean
}) {
  const [editing, setEditing] = useState<Food | null>(null)
  const [showForm, setShowForm] = useState(false)

  const blank: Partial<Food> = {
    name: '',
    category: 'بروتين',
    calories: 0,
    protein_g: 0,
    carbs_g: 0,
    fats_g: 0,
    description: '',
    meal_type: 'snacks',
    suitable_conditions: [],
    avoid_conditions: [],
  }

  const handleSave = async (data: Partial<Food>) => {
    if (editing) {
      const { data: updated } = await supabase.from('foods').update(data).eq('id', editing.id).select().single()
      setFoods(foods.map((f) => (f.id === editing.id ? updated : f)))
      showToast('تم تحديث الوجبة بنجاح')
    } else {
      const { data: created } = await supabase.from('foods').insert(data).select().single()
      setFoods([created, ...foods])
      showToast('تم إضافة الوجبة بنجاح')
    }
    setShowForm(false)
    setEditing(null)
  }

  const handleDelete = async (id: string) => {
    await supabase.from('foods').delete().eq('id', id)
    setFoods(foods.filter((f) => f.id !== id))
    showToast('تم حذف الوجبة')
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
      {/* Form */}
      <div className="lg:col-span-5">
        <FoodForm
          key={editing?.id ?? 'new'}
          initial={editing ?? blank}
          isEditing={!!editing}
          onSave={handleSave}
          onCancel={() => { setShowForm(false); setEditing(null) }}
          autoShow={showForm || !!editing}
        />
      </div>

      {/* Table */}
      <div className="lg:col-span-7">
        <DataTable
          items={foods}
          loading={loading}
          onEdit={(f) => { setEditing(f); setShowForm(true) }}
          onDelete={handleDelete}
          icon={Salad}
          typeLabel="وجبة"
          columns={[
            { key: 'name', label: 'الاسم' },
            { key: 'category', label: 'التصنيف' },
            { key: 'calories', label: 'السعرات' },
          ]}
        />
      </div>
    </div>
  )
}

function FoodForm({
  initial,
  isEditing,
  onSave,
  onCancel,
  autoShow,
}: {
  initial: Partial<Food>
  isEditing: boolean
  onSave: (d: Partial<Food>) => void
  onCancel: () => void
  autoShow: boolean
}) {
  const [form, setForm] = useState(initial)
  const [suitable, setSuitable] = useState((initial.suitable_conditions ?? []).join('، '))
  const [avoid, setAvoid] = useState((initial.avoid_conditions ?? []).join('، '))

  const submit = () => {
    onSave({
      ...form,
      suitable_conditions: suitable.split('،').map((s) => s.trim()).filter(Boolean),
      avoid_conditions: avoid.split('،').map((s) => s.trim()).filter(Boolean),
    })
  }

  return (
    <div className="card p-6">
      <div className="flex items-center gap-3 mb-6 border-b border-outline-variant/20 pb-4">
        <Salad className="w-5 h-5 text-secondary" />
        <h3 className="font-bold text-secondary">{isEditing ? 'تعديل وجبة' : 'إضافة وجبة جديدة'}</h3>
      </div>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-on-surface-variant mb-1.5">اسم الوجبة</label>
          <input
            value={form.name ?? ''}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="مثال: سلطة الكينوا"
            className="input-field"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-on-surface-variant mb-1.5">تصنيف الوجبة</label>
          <select
            value={form.category ?? 'بروتين'}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="input-field"
          >
            <option>بروتين</option>
            <option>فواكه</option>
            <option>مكسرات</option>
            <option>خضار</option>
            <option>حبوب</option>
            <option>ألبان</option>
            <option>دهون صحية</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-on-surface-variant mb-1.5">
            فئة الوجبة <span className="text-error">*</span>
          </label>
          <select
            value={form.meal_type ?? 'snacks'}
            onChange={(e) => setForm({ ...form, meal_type: e.target.value as MealType })}
            className="input-field"
          >
            {Object.entries(MEAL_TYPE_LABELS).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-on-surface-variant mb-1.5">رابط صورة الوجبة</label>
          <input
            value={form.image_url ?? ''}
            onChange={(e) => setForm({ ...form, image_url: e.target.value })}
            placeholder="https://..."
            className="input-field"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-on-surface-variant mb-1.5">الوصف</label>
          <textarea
            value={form.description ?? ''}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="وصف مختصر للوجبة..."
            className="input-field min-h-[80px] resize-none"
          />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="bg-tertiary-fixed/30 p-3 rounded-lg text-center">
            <label className="block text-xs font-bold text-tertiary mb-1">السعرات</label>
            <input
              type="number"
              value={form.calories ?? 0}
              onChange={(e) => setForm({ ...form, calories: +e.target.value })}
              className="w-full bg-transparent text-center font-bold text-tertiary focus:outline-none"
            />
          </div>
          <div className="bg-secondary-fixed/30 p-3 rounded-lg text-center">
            <label className="block text-xs font-bold text-secondary mb-1">بروتين (جم)</label>
            <input
              type="number"
              step="0.1"
              value={form.protein_g ?? 0}
              onChange={(e) => setForm({ ...form, protein_g: +e.target.value })}
              className="w-full bg-transparent text-center font-bold text-secondary focus:outline-none"
            />
          </div>
          <div className="bg-primary-fixed/30 p-3 rounded-lg text-center">
            <label className="block text-xs font-bold text-primary mb-1">كربوهيدرات</label>
            <input
              type="number"
              step="0.1"
              value={form.carbs_g ?? 0}
              onChange={(e) => setForm({ ...form, carbs_g: +e.target.value })}
              className="w-full bg-transparent text-center font-bold text-primary focus:outline-none"
            />
          </div>
          <div className="bg-error-container/30 p-3 rounded-lg text-center">
            <label className="block text-xs font-bold text-error mb-1">دهون (جم)</label>
            <input
              type="number"
              step="0.1"
              value={form.fats_g ?? 0}
              onChange={(e) => setForm({ ...form, fats_g: +e.target.value })}
              className="w-full bg-transparent text-center font-bold text-error focus:outline-none"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-on-surface-variant mb-1.5">مناسبة للحالات (افصل بفاصلة)</label>
          <input
            value={suitable}
            onChange={(e) => setSuitable(e.target.value)}
            placeholder="healthy، diabetes، heart"
            className="input-field"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-on-surface-variant mb-1.5">ممنوعة للحالات (افصل بفاصلة)</label>
          <input
            value={avoid}
            onChange={(e) => setAvoid(e.target.value)}
            placeholder="diabetes، heart"
            className="input-field"
          />
        </div>
        <div className="flex gap-2">
          <button onClick={submit} className="btn-primary flex-1">
            <Save className="w-4 h-4" />
            {isEditing ? 'تحديث' : 'حفظ الوجبة'}
          </button>
          {isEditing && (
            <button onClick={onCancel} className="btn-outline">
              <X className="w-4 h-4" />
              إلغاء
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

// ============ Exercise Admin ============
function ExerciseAdmin({
  exercises,
  setExercises,
  showToast,
  loading,
}: {
  exercises: Exercise[]
  setExercises: (e: Exercise[]) => void
  showToast: (m: string) => void
  loading: boolean
}) {
  const [editing, setEditing] = useState<Exercise | null>(null)

  const blank: Partial<Exercise> = {
    name: '',
    gender: 'both',
    category: 'strength',
    goal: '',
    target_conditions: [],
    sets: 3,
    reps: 12,
    duration_min: 0,
    description: '',
  }

  const handleSave = async (data: Partial<Exercise>) => {
    if (editing) {
      const { data: updated } = await supabase.from('exercises').update(data).eq('id', editing.id).select().single()
      setExercises(exercises.map((e) => (e.id === editing.id ? updated : e)))
      showToast('تم تحديث التمرين بنجاح')
    } else {
      const { data: created } = await supabase.from('exercises').insert(data).select().single()
      setExercises([created, ...exercises])
      showToast('تم إضافة التمرين بنجاح')
    }
    setEditing(null)
  }

  const handleDelete = async (id: string) => {
    await supabase.from('exercises').delete().eq('id', id)
    setExercises(exercises.filter((e) => e.id !== id))
    showToast('تم حذف التمرين')
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
      <div className="lg:col-span-5">
        <ExerciseForm
          key={editing?.id ?? 'new'}
          initial={editing ?? blank}
          isEditing={!!editing}
          onSave={handleSave}
          onCancel={() => setEditing(null)}
        />
      </div>
      <div className="lg:col-span-7">
        <DataTable
          items={exercises}
          loading={loading}
          onEdit={(e) => setEditing(e as Exercise)}
          onDelete={handleDelete}
          icon={Dumbbell}
          typeLabel="تمرين"
          columns={[
            { key: 'name', label: 'الاسم' },
            { key: 'gender', label: 'الجنس' },
            { key: 'category', label: 'النوع' },
          ]}
        />
      </div>
    </div>
  )
}

function ExerciseForm({
  initial,
  isEditing,
  onSave,
  onCancel,
}: {
  initial: Partial<Exercise>
  isEditing: boolean
  onSave: (d: Partial<Exercise>) => void
  onCancel: () => void
}) {
  const [form, setForm] = useState(initial)
  const [conditions, setConditions] = useState((initial.target_conditions ?? []).join('، '))

  const submit = () => {
    onSave({
      ...form,
      target_conditions: conditions.split('،').map((s) => s.trim()).filter(Boolean),
    })
  }

  return (
    <div className="card p-6">
      <div className="flex items-center gap-3 mb-6 border-b border-outline-variant/20 pb-4">
        <Dumbbell className="w-5 h-5 text-secondary" />
        <h3 className="font-bold text-secondary">{isEditing ? 'تعديل تمرين' : 'إضافة تمرين'}</h3>
      </div>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-on-surface-variant mb-1.5">عنوان التمرين</label>
          <input
            value={form.name ?? ''}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="مثال: ضغط الصدر بالدمبل"
            className="input-field"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-on-surface-variant mb-1.5">الجنس</label>
            <select value={form.gender ?? 'both'} onChange={(e) => setForm({ ...form, gender: e.target.value })} className="input-field">
              <option value="both">كلاهما</option>
              <option value="male">ذكر</option>
              <option value="female">أنثى</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-on-surface-variant mb-1.5">فئة التمرين</label>
            <select value={form.category ?? 'strength'} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input-field">
              <option value="strength">قوة</option>
              <option value="cardio">كارديو</option>
              <option value="physiotherapy">علاج طبيعي</option>
              <option value="flexibility">مرونة</option>
            </select>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-on-surface-variant mb-1.5">الهدف</label>
          <select value={form.goal ?? ''} onChange={(e) => setForm({ ...form, goal: e.target.value })} className="input-field">
            <option value="">عام</option>
            <option value="weight_loss">خسارة الوزن</option>
            <option value="fat_burn">حرق الدهون</option>
            <option value="muscle_building">بناء العضلات</option>
            <option value="general_fitness">لياقة عامة</option>
          </select>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-sm font-medium text-on-surface-variant mb-1.5">المجموعات</label>
            <input type="number" value={form.sets ?? 3} onChange={(e) => setForm({ ...form, sets: +e.target.value })} className="input-field text-center" />
          </div>
          <div>
            <label className="block text-sm font-medium text-on-surface-variant mb-1.5">التكرارات</label>
            <input type="number" value={form.reps ?? 12} onChange={(e) => setForm({ ...form, reps: +e.target.value })} className="input-field text-center" />
          </div>
          <div>
            <label className="block text-sm font-medium text-on-surface-variant mb-1.5">المدة (دقيقة)</label>
            <input type="number" value={form.duration_min ?? 0} onChange={(e) => setForm({ ...form, duration_min: +e.target.value })} className="input-field text-center" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-on-surface-variant mb-1.5">الحالات المستهدفة (افصل بفاصلة)</label>
          <input
            value={conditions}
            onChange={(e) => setConditions(e.target.value)}
            placeholder="spine، osteoporosis"
            className="input-field"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-on-surface-variant mb-1.5">تعليمات التنفيذ</label>
          <textarea
            value={form.description ?? ''}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="اكتب الخطوات بالتفصيل..."
            className="input-field min-h-[100px] resize-none"
          />
        </div>
        <div className="flex gap-2">
          <button onClick={submit} className="btn-primary flex-1">
            <Save className="w-4 h-4" />
            {isEditing ? 'تحديث' : 'إضافة للقائمة'}
          </button>
          {isEditing && (
            <button onClick={onCancel} className="btn-outline">
              <X className="w-4 h-4" />
              إلغاء
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

// ============ Tips Admin ============
function TipsAdmin({
  tips,
  setTips,
  showToast,
  loading,
}: {
  tips: MedicalTip[]
  setTips: (t: MedicalTip[]) => void
  showToast: (m: string) => void
  loading: boolean
}) {
  const [editing, setEditing] = useState<MedicalTip | null>(null)

  const blank: Partial<MedicalTip> = {
    condition: '',
    recommended: [],
    forbidden: [],
    advice: '',
  }

  const handleSave = async (data: Partial<MedicalTip>) => {
    if (editing) {
      const { data: updated } = await supabase.from('medical_tips').update(data).eq('id', editing.id).select().single()
      setTips(tips.map((t) => (t.id === editing.id ? updated : t)))
      showToast('تم تحديث النصيحة بنجاح')
    } else {
      const { data: created } = await supabase.from('medical_tips').insert(data).select().single()
      setTips([created, ...tips])
      showToast('تم إضافة النصيحة بنجاح')
    }
    setEditing(null)
  }

  const handleDelete = async (id: string) => {
    await supabase.from('medical_tips').delete().eq('id', id)
    setTips(tips.filter((t) => t.id !== id))
    showToast('تم حذف النصيحة')
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
      <div className="lg:col-span-5">
        <TipForm
          key={editing?.id ?? 'new'}
          initial={editing ?? blank}
          isEditing={!!editing}
          onSave={handleSave}
          onCancel={() => setEditing(null)}
        />
      </div>
      <div className="lg:col-span-7">
        <DataTable
          items={tips}
          loading={loading}
          onEdit={(t) => setEditing(t as MedicalTip)}
          onDelete={handleDelete}
          icon={BookOpen}
          typeLabel="نصيحة"
          columns={[
            { key: 'condition', label: 'الحالة' },
            { key: 'recommended', label: 'الموصى به', render: (v: string[]) => `${(v ?? []).length} عناصر` },
            { key: 'forbidden', label: 'الممنوع', render: (v: string[]) => `${(v ?? []).length} عناصر` },
          ]}
        />
      </div>
    </div>
  )
}

function TipForm({
  initial,
  isEditing,
  onSave,
  onCancel,
}: {
  initial: Partial<MedicalTip>
  isEditing: boolean
  onSave: (d: Partial<MedicalTip>) => void
  onCancel: () => void
}) {
  const [form, setForm] = useState(initial)
  const [recommended, setRecommended] = useState((initial.recommended ?? []).join('، '))
  const [forbidden, setForbidden] = useState((initial.forbidden ?? []).join('، '))

  const submit = () => {
    onSave({
      ...form,
      recommended: recommended.split('،').map((s) => s.trim()).filter(Boolean),
      forbidden: forbidden.split('،').map((s) => s.trim()).filter(Boolean),
    })
  }

  return (
    <div className="card p-6">
      <div className="flex items-center gap-3 mb-6 border-b border-outline-variant/20 pb-4">
        <BookOpen className="w-5 h-5 text-secondary" />
        <h3 className="font-bold text-secondary">{isEditing ? 'تعديل نصيحة طبية' : 'إضافة نصيحة طبية'}</h3>
      </div>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-on-surface-variant mb-1.5">الحالة الصحية</label>
          <input
            value={form.condition ?? ''}
            onChange={(e) => setForm({ ...form, condition: e.target.value })}
            placeholder="مثال: diabetes"
            className="input-field"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-on-surface-variant mb-1.5">الأطعمة الموصى بها (افصل بفاصلة)</label>
          <textarea
            value={recommended}
            onChange={(e) => setRecommended(e.target.value)}
            placeholder="خضار ورقية، بروتين خالي الدهن..."
            className="input-field min-h-[80px] resize-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-on-surface-variant mb-1.5">الأطعمة الممنوعة (افصل بفاصلة)</label>
          <textarea
            value={forbidden}
            onChange={(e) => setForbidden(e.target.value)}
            placeholder="سكر مضاف، حلويات..."
            className="input-field min-h-[80px] resize-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-on-surface-variant mb-1.5">نصيحة طبية</label>
          <textarea
            value={form.advice ?? ''}
            onChange={(e) => setForm({ ...form, advice: e.target.value })}
            placeholder="اكتب النصيحة الطبية..."
            className="input-field min-h-[100px] resize-none"
          />
        </div>
        <div className="flex gap-2">
          <button onClick={submit} className="btn-primary flex-1">
            <Save className="w-4 h-4" />
            {isEditing ? 'تحديث' : 'حفظ النصيحة'}
          </button>
          {isEditing && (
            <button onClick={onCancel} className="btn-outline">
              <X className="w-4 h-4" />
              إلغاء
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

// ============ Shared Data Table ============
function DataTable({
  items,
  loading,
  onEdit,
  onDelete,
  icon: Icon,
  typeLabel,
  columns,
}: {
  items: { id: string; [key: string]: any }[]
  loading: boolean
  onEdit: (item: any) => void
  onDelete: (id: string) => void
  icon: typeof Salad
  typeLabel: string
  columns: { key: string; label: string; render?: (v: any) => string }[]
}) {
  if (loading) {
    return (
      <div className="card p-8 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="card overflow-hidden">
      <div className="p-4 border-b border-outline-variant/20 flex justify-between items-center flex-row-reverse">
        <h3 className="font-bold text-on-surface">أحدث المدخلات</h3>
        <div className="flex gap-2">
          <button className="flex items-center gap-1 text-xs px-3 py-1 bg-surface-container rounded-full text-on-surface-variant hover:bg-surface-container-high transition-all">
            <Filter className="w-4 h-4" />
            فلترة
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-right border-collapse">
          <thead>
            <tr className="bg-surface-container-low">
              {columns.map((c) => (
                <th key={c.key} className="px-4 py-3 font-medium text-sm text-on-surface-variant">
                  {c.label}
                </th>
              ))}
              <th className="px-4 py-3 font-medium text-sm text-on-surface-variant text-left">الإجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/10">
            {items.map((item) => (
              <tr key={item.id} className="hover:bg-surface-container-lowest transition-colors">
                {columns.map((c) => (
                  <td key={c.key} className="px-4 py-3">
                    <div className="flex items-center gap-2 flex-row-reverse">
                      <span className="w-8 h-8 rounded bg-secondary-fixed/20 flex items-center justify-center text-secondary shrink-0">
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="text-sm font-medium text-on-surface">
                        {c.render ? c.render(item[c.key]) : String(item[c.key] ?? '')}
                      </span>
                    </div>
                  </td>
                ))}
                <td className="px-4 py-3 text-left">
                  <div className="flex items-center gap-1 justify-end">
                    <button onClick={() => onEdit(item)} className="p-1.5 text-outline hover:text-primary transition-all rounded-lg hover:bg-primary/5">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button onClick={() => onDelete(item.id)} className="p-1.5 text-outline hover:text-error transition-all rounded-lg hover:bg-error/5">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-4 bg-surface-container-low flex justify-between items-center px-6">
        <span className="text-sm text-on-surface-variant">{items.length} {typeLabel}</span>
      </div>
    </div>
  )
}

/* ---------- Users Admin ---------- */

function UsersAdmin({ showToast }: { showToast: (msg: string, type?: 'success' | 'error') => void }) {
  const [users, setUsers] = useState<AuthUser[]>([])
  const [filter, setFilter] = useState<HealthCondition | 'all'>('all')
  const [search, setSearch] = useState('')
  const [messageUser, setMessageUser] = useState<AuthUser | null>(null)
  const [messageText, setMessageText] = useState('')

  const load = useCallback(() => {
    setUsers(getAllUsers().filter((u) => u.role === 'user'))
  }, [])

  useEffect(() => { load() }, [load])

  const filtered = filterUsersByCondition(users, filter).filter((u) => {
    if (!search) return true
    return u.name.includes(search) || u.phone.includes(search)
  })

  const handleSend = () => {
    if (!messageUser || !messageText.trim()) return
    sendMessage(messageUser.id, messageText.trim())
    showToast('تم إرسال الرسالة بنجاح', 'success')
    setMessageUser(null)
    setMessageText('')
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="بحث بالاسم أو الهاتف..."
            className="w-full bg-surface-container-low border-none rounded-full py-2.5 pr-10 pl-4 focus:ring-2 focus:ring-primary/20 outline-none text-right"
          />
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value as HealthCondition | 'all')}
          className="input-field sm:w-48"
        >
          <option value="all">كل الحالات</option>
          {Object.entries(CONDITION_LABELS).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="card p-12 text-center">
          <Users className="w-12 h-12 text-outline mx-auto mb-3" />
          <p className="text-on-surface-variant">لا يوجد مستخدمون مسجلون بعد.</p>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-right">
              <thead className="bg-surface-container-low">
                <tr>
                  <th className="px-6 py-3 text-sm font-medium text-on-surface-variant">الاسم</th>
                  <th className="px-6 py-3 text-sm font-medium text-on-surface-variant">الهاتف</th>
                  <th className="px-6 py-3 text-sm font-medium text-on-surface-variant">الهدف</th>
                  <th className="px-6 py-3 text-sm font-medium text-on-surface-variant">الحالة الصحية</th>
                  <th className="px-6 py-3 text-sm font-medium text-on-surface-variant">إجراء</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10">
                {filtered.map((u) => (
                  <tr key={u.id} className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">
                          {u.name.charAt(0)}
                        </span>
                        <span className="font-medium text-on-surface">{u.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-on-surface-variant" dir="ltr">{u.phone}</td>
                    <td className="px-6 py-4 text-sm text-on-surface-variant">{userGoalLabel(u.profile?.goal)}</td>
                    <td className="px-6 py-4">
                      <span className="chip text-xs bg-secondary/10 text-secondary">
                        {userConditionLabels(u.profile?.conditions)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => setMessageUser(u)}
                        className="flex items-center gap-1.5 text-sm font-medium text-primary hover:bg-primary/5 px-3 py-1.5 rounded-lg transition-colors"
                      >
                        <MessageSquare className="w-4 h-4" />
                        رسالة
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 bg-surface-container-low">
            <span className="text-sm text-on-surface-variant">{filtered.length} مستخدم</span>
          </div>
        </div>
      )}

      {/* Message modal */}
      <AnimatePresence>
        {messageUser && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4"
            onClick={() => setMessageUser(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-surface rounded-2xl p-6 w-full max-w-md shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                  <MessageSquare className="w-6 h-6" />
                </span>
                <div>
                  <h3 className="font-bold text-on-surface">إرسال رسالة</h3>
                  <p className="text-sm text-on-surface-variant">إلى: {messageUser.name}</p>
                </div>
              </div>
              <textarea
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                placeholder="اكتب رسالتك أو تنبيهك هنا..."
                rows={4}
                className="input-field resize-none"
                autoFocus
              />
              <div className="flex gap-2 mt-4">
                <button onClick={handleSend} className="btn-primary flex-1">
                  <Send className="w-4 h-4" />
                  إرسال
                </button>
                <button
                  onClick={() => { setMessageUser(null); setMessageText('') }}
                  className="btn-outline flex-1"
                >
                  إلغاء
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
