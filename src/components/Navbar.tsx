import { NavLink, useNavigate } from 'react-router-dom'
import { Heart, Menu, X, Bell, LogIn, LogOut, ShieldCheck } from 'lucide-react'
import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const { user, isAdmin, logout, messages } = useAuth()
  const unreadCount = messages.filter((m) => !m.read).length

  const links = [
    { to: '/', label: 'الرئيسية' },
    { to: '/onboarding', label: 'استبيان مخصص' },
    { to: '/dashboard', label: 'لوحة التحكم' },
    { to: '/nutrition-guide', label: 'دليل التغذية' },
    { to: '/food-catalog', label: 'كتالوج الأطعمة' },
    ...(isAdmin ? [{ to: '/admin', label: 'لوحة الإدارة' }] : []),
  ]

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="bg-surface shadow-sm flex flex-row-reverse justify-between items-center px-4 md:px-margin-desktop w-full h-16 sticky top-0 z-50">
      <button
        onClick={() => navigate('/')}
        className="flex items-center gap-2 text-primary font-bold text-xl"
      >
        <span className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center text-on-primary">
          <Heart className="w-5 h-5" fill="white" />
        </span>
        <span className="font-bold text-headline-lg text-primary">حيوية</span>
      </button>

      <div className="hidden md:flex gap-1 flex-row-reverse">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            className={({ isActive }) =>
              `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'text-primary bg-primary/5'
                  : 'text-on-surface-variant hover:bg-surface-container-high'
              }`
            }
          >
            {l.label}
          </NavLink>
        ))}
      </div>

      <div className="flex items-center gap-2 flex-row-reverse">
        {user && !isAdmin && (
          <button
            onClick={() => navigate('/dashboard')}
            className="hidden sm:flex relative p-2 rounded-full text-on-surface-variant hover:bg-surface-container-high transition-colors"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 left-1 w-4 h-4 bg-error text-on-error text-[10px] font-bold rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>
        )}
        {isAdmin && (
          <span className="hidden sm:flex items-center gap-1 text-xs font-bold text-primary bg-primary/10 px-3 py-1.5 rounded-full">
            <ShieldCheck className="w-4 h-4" />
            مدير
          </span>
        )}
        {user ? (
          <button
            onClick={handleLogout}
            className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-on-surface-variant hover:text-error px-3 py-2 rounded-lg hover:bg-error/5 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            خروج
          </button>
        ) : (
          <button
            onClick={() => navigate('/login')}
            className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-on-primary bg-primary px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
          >
            <LogIn className="w-4 h-4" />
            دخول
          </button>
        )}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-surface-container-high"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden absolute top-16 right-0 left-0 border-t border-outline-variant/20 bg-surface px-4 py-3 space-y-1 shadow-md">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-2.5 rounded-lg text-sm font-medium ${
                  isActive ? 'text-primary bg-primary/5' : 'text-on-surface-variant hover:bg-surface-container'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          {user ? (
            <button
              onClick={() => { setOpen(false); handleLogout() }}
              className="block w-full text-right px-4 py-2.5 rounded-lg text-sm font-medium text-error hover:bg-error/5"
            >
              تسجيل الخروج
            </button>
          ) : (
            <NavLink
              to="/login"
              onClick={() => setOpen(false)}
              className="block px-4 py-2.5 rounded-lg text-sm font-medium text-primary bg-primary/5"
            >
              تسجيل الدخول
            </NavLink>
          )}
        </div>
      )}
    </header>
  )
}
