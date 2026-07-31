import { useEffect, useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Apple, Search, Flame, Beef, Wheat, Droplet, Plus } from 'lucide-react'
import { supabase } from '../lib/supabase'
import type { Food } from '../types'
import { PageTransition, StaggerContainer, StaggerItem } from '../components/Animations'

export default function FoodCatalog() {
  const [foods, setFoods] = useState<Food[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from('foods').select('*')
      setFoods(data ?? [])
      setLoading(false)
    })()
  }, [])

  const categories = useMemo(() => {
    const set = new Set(foods.map((f) => f.category))
    return ['all', ...Array.from(set)]
  }, [foods])

  const filtered = foods.filter((f) => {
    const matchSearch = f.name.includes(search) || f.description.includes(search)
    const matchCat = category === 'all' || f.category === category
    return matchSearch && matchCat
  })

  if (loading) {
    return (
      <div className="flex items-center justify-center py-32">
        <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <PageTransition>
      <div className="max-w-container-max mx-auto px-4 md:px-margin-desktop py-10">
        <div className="mb-8 text-right">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-2">كتالوج الأغذية الصحية</h2>
          <p className="text-lg text-on-surface-variant">اكتشف المكونات المثالية لنظامك الغذائي المتوازن</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="بحث عن أطعمة صحية..."
              className="w-full bg-surface-container-low border-none rounded-full py-2.5 pr-10 pl-4 focus:ring-2 focus:ring-primary/20 outline-none text-right"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all active:scale-95 ${
                  category === c
                    ? 'bg-primary text-on-primary'
                    : 'bg-white border border-outline-variant text-on-surface-variant hover:bg-surface-container'
                }`}
              >
                {c === 'all' ? 'الكل' : c}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <StaggerContainer>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter">
            {filtered.map((f) => (
              <StaggerItem key={f.id}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="bg-surface-container-lowest rounded-xl shadow-soft border border-outline-variant/10 overflow-hidden group"
                >
                  <div className="relative h-48 overflow-hidden">
                    {f.image_url ? (
                      <img
                        src={f.image_url}
                        alt={f.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full bg-surface-container-high flex items-center justify-center">
                        <Apple className="w-12 h-12 text-outline" />
                      </div>
                    )}
                    <span className="absolute top-3 right-3 bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-sm font-medium">
                      {f.category}
                    </span>
                  </div>
                  <div className="p-6 text-right">
                    <h3 className="font-bold text-on-surface mb-4">{f.name}</h3>
                    <p className="text-sm text-on-surface-variant mb-4 leading-relaxed">{f.description}</p>
                    <div className="grid grid-cols-4 gap-2 text-center border-t border-outline-variant/10 pt-4">
                      <div className="flex flex-col">
                        <span className="text-caption-sm text-on-surface-variant">سعرات</span>
                        <span className="font-bold text-primary">{f.calories}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-caption-sm text-on-surface-variant">بروتين</span>
                        <span className="font-bold text-secondary">{f.protein_g}جم</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-caption-sm text-on-surface-variant">كربوهيدرات</span>
                        <span className="font-bold text-tertiary">{f.carbs_g}جم</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-caption-sm text-on-surface-variant">دهون</span>
                        <span className="font-bold text-error">{f.fats_g}جم</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </div>
        </StaggerContainer>

        {filtered.length === 0 && (
          <p className="text-center text-on-surface-variant py-12">لا توجد أطعمة مطابقة لبحثك.</p>
        )}

        {/* Bento stats */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="md:col-span-2 bg-primary-container text-on-primary-container p-8 rounded-2xl flex flex-col justify-between overflow-hidden relative group">
            <div className="relative z-10">
              <h4 className="text-2xl font-bold mb-2">خطة غذائية ذكية</h4>
              <p className="opacity-90 max-w-xs">دع حاسبتنا تصمم لك وجباتك بناءً على احتياجاتك اليومية من الماكروز.</p>
            </div>
            <button
              onClick={() => window.location.href = '/'}
              className="relative z-10 mt-8 self-start px-6 py-2 bg-white text-primary font-medium rounded-full shadow-lg active:scale-95 transition-all"
            >
              ابدأ الآن
            </button>
            <div className="absolute -left-10 -bottom-10 w-48 h-48 bg-white/10 rounded-full group-hover:scale-110 transition-transform duration-700" />
          </div>
          <div className="bg-surface-container-high p-6 rounded-2xl flex flex-col items-center justify-center text-center">
            <Apple className="w-12 h-12 text-secondary mb-2" />
            <span className="font-bold text-on-surface">{foods.length}+</span>
            <span className="text-sm text-on-surface-variant">مكون غذائي</span>
          </div>
          <div className="bg-secondary-container p-6 rounded-2xl flex flex-col items-center justify-center text-center">
            <Beef className="w-12 h-12 text-on-secondary-container mb-2" />
            <span className="font-bold text-on-secondary-container">موثق</span>
            <span className="text-sm text-on-secondary-container opacity-80">بيانات دقيقة 100%</span>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
