import { ArrowRight } from 'lucide-react'

interface CategoryCardProps {
  label: string
  count: number
  icon: string
  active?: boolean
  onClick?: () => void
}

export default function CategoryCard({ label, count, icon, active = false, onClick }: CategoryCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-2xl border p-4 text-left transition ${active ? 'border-yellow-400 bg-yellow-50 shadow-sm shadow-yellow-100 dark:border-yellow-400/60 dark:bg-yellow-500/10' : 'border-slate-200 bg-white hover:border-yellow-300 hover:shadow-sm dark:border-slate-700 dark:bg-slate-950/80 dark:hover:border-yellow-400'}`}
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-slate-800 dark:text-white">{label}</span>
        <ArrowRight className={`h-4 w-4 ${active ? 'text-yellow-500' : 'text-slate-400 dark:text-slate-300'}`} />
      </div>
      <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">{count} articles</p>
      <p className="mt-2 text-xs uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">{icon}</p>
    </button>
  )
}
