import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LogIn, Lock, User, Phone, ShieldCheck } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { PageTransition, FadeIn } from '../components/Animations'

export default function Login() {
  const navigate = useNavigate()
  const { login, adminLogin } = useAuth()
  const [mode, setMode] = useState<'user' | 'admin'>('user')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleUserLogin = <p className="text-xs text-outline text-center">كلمة المرور الافتراضية: </p> (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !phone.trim()) {
      setError('يرجى إدخال الاسم ورقم الهاتف')
      return
    }
    login(name.trim(), phone.trim(), {
      name: name.trim(),
      gender: 'male',
      age: 28,
      weight: 75,
      height: 175,
      goal: 'fat_burn',
      activityLevel: 'moderate',
      conditions: ['healthy'],
    })
    navigate('/onboarding')
  }

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (!adminLogin(password)) {
      setError('كلمة المرور غير صحيحة')
      return
    }
    navigate('/admin')
  }

  return (
    <PageTransition>
      <div className="flex items-center justify-center min-h-[70vh] px-4 py-10">
        <FadeIn className="w-full max-w-md">
          <div className="card p-8">
            <div className="flex flex-col items-center text-center mb-6">
              <span className="w-16 h-16 rounded-2xl bg-primary text-on-primary flex items-center justify-center mb-4">
                <LogIn className="w-8 h-8" />
              </span>
              <h1 className="text-2xl font-bold text-on-surface mb-1">تسجيل الدخول</h1>
              <p className="text-sm text-on-surface-variant">اختر نوع الدخول للمتابعة</p>
            </div>

            {/* Mode toggle */}
            <div className="grid grid-cols-2 gap-2 mb-6 p-1 bg-surface-container-low rounded-xl">
              <button
                onClick={() => { setMode('user'); setError('') }}
                className={`py-2.5 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                  mode === 'user' ? 'bg-primary text-on-primary shadow-sm' : 'text-on-surface-variant'
                }`}
              >
                <User className="w-4 h-4" />
                مستخدم
              </button>
              <button
                onClick={() => { setMode('admin'); setError('') }}
                className={`py-2.5 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                  mode === 'admin' ? 'bg-primary text-on-primary shadow-sm' : 'text-on-surface-variant'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                مدير
              </button>
            </div>

            {mode === 'user' ? (
              <form onSubmit={handleUserLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-on-surface-variant mb-1.5">الاسم الكامل</label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="أدخل اسمك"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-on-surface-variant mb-1.5">رقم الهاتف</label>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="مثال: 0954704316"
                    className="input-field"
                    dir="ltr"
                  />
                </div>
                {error && <p className="text-sm text-error">{error}</p>}
                <button type="submit" className="btn-primary w-full">
                  <User className="w-4 h-4" />
                  متابعة
                </button>
                <p className="text-xs text-on-surface-variant text-center">
                  سيتم إنشاء حسابك تلقائياً عند أول دخول
                </p>
              </form>
            ) : (
              <form onSubmit={handleAdminLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-on-surface-variant mb-1.5">كلمة المرور</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setError('') }}
                    placeholder="••••••••"
                    className={`input-field text-center tracking-widest ${error ? 'border-error ring-2 ring-error/20' : ''}`}
                    autoFocus
                  />
                  {error && <p className="text-sm text-error">{error}</p>}
                </div>
                <button type="submit" className="btn-primary w-full">
                  <Lock className="w-4 h-4" />
                  دخول المدير
                </button>
                 <p className="text-xs text-outline text-center">كلمة المرور الافتراضية: admin123</p> 
              </form>
            )}
          </div>
        </FadeIn>
      </div>
    </PageTransition>
  )
}
