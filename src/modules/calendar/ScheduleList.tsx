import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { deadlines, departmentEvents, reminders } from './mockData'

const categories = ['Upcoming', 'Reminders', 'Events'] as const

type Category = (typeof categories)[number]

const contentMap: Record<Category, Array<{ id: string; title: string; subtitle: string; meta: string; badge: string; accent: string }>> = {
  Upcoming: deadlines.map((item) => ({
    id: item.id,
    title: item.title,
    subtitle: item.relatedDocument,
    meta: `${item.dueDate} • ${item.department}`,
    badge: item.status,
    accent: 'bg-amber-50 text-amber-700 border-amber-200',
  })),
  Reminders: reminders.map((item) => ({
    id: item.id,
    title: item.title,
    subtitle: item.category,
    meta: item.when,
    badge: item.recurrence,
    accent: 'bg-sky-50 text-sky-700 border-sky-200',
  })),
  Events: departmentEvents.map((item) => ({
    id: item.id,
    title: item.title,
    subtitle: item.organizer,
    meta: `${item.date} • ${item.time}`,
    badge: item.status,
    accent: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  })),
}

export default function ScheduleList() {
  const [activeCategory, setActiveCategory] = useState<Category>('Upcoming')
  const [page, setPage] = useState(1)

  const items = useMemo(() => contentMap[activeCategory], [activeCategory])
  const pageSize = 6
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize))
  const visibleItems = useMemo(() => items.slice((page - 1) * pageSize, page * pageSize), [items, page])

  const handleCategoryChange = (category: Category) => {
    setActiveCategory(category)
    setPage(1)
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="rounded-[24px] border border-slate-200/80 bg-white/80 p-5 shadow-[0_20px_80px_-24px_rgba(17,24,39,0.2)] backdrop-blur-xl"
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Upcoming</h3>
          <p className="text-sm text-slate-600">Switch between upcoming items and keep the list focused.</p>
        </div>
        <div className="flex gap-2 rounded-full border border-slate-200 bg-slate-50 p-1">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => handleCategoryChange(category)}
              className={`rounded-full px-3 py-1 text-sm font-medium transition ${activeCategory === category ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-200'}`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${activeCategory}-${page}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="space-y-3"
        >
          {visibleItems.map((item) => (
            <div key={item.id} className={`rounded-2xl border p-3 ${item.accent}`}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-slate-900">{item.title}</p>
                  <p className="mt-1 text-sm text-slate-600">{item.subtitle}</p>
                </div>
                <span className="rounded-full border border-slate-200 bg-white/80 px-2.5 py-1 text-xs font-semibold text-slate-700">
                  {item.badge}
                </span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-slate-600">
                <span>{item.meta}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>

      <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3">
        <p className="text-sm text-slate-500">Page {page} of {totalPages}</p>
        <div className="flex gap-2">
          <button type="button" onClick={() => setPage((current) => Math.max(1, current - 1))} disabled={page === 1} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-50">
            Previous
          </button>
          <button type="button" onClick={() => setPage((current) => Math.min(totalPages, current + 1))} disabled={page === totalPages} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-50">
            Next
          </button>
        </div>
      </div>
    </motion.section>
  )
}
