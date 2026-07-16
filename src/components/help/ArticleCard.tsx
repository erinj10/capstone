import { Clock3, Sparkles } from 'lucide-react'

interface ArticleCardProps {
  title: string
  summary: string
  category: string
  readTime: string
  updatedAt: string
  icon: string
  featured?: boolean
}

export default function ArticleCard({ title, summary, category, readTime, updatedAt, icon, featured = false }: ArticleCardProps) {
  return (
    <article className={`rounded-3xl border bg-white/90 p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${featured ? 'border-yellow-300 bg-yellow-50/80 dark:border-yellow-400/70 dark:bg-yellow-500/5' : 'border-slate-200 dark:border-slate-700 dark:bg-slate-950/80'}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="rounded-2xl bg-slate-900 p-2 text-yellow-400 dark:bg-slate-800">
          {icon === 'Sparkles' ? <Sparkles className="h-4 w-4" /> : <span className="text-xs font-semibold">{icon}</span>}
        </div>
        <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">{category}</span>
      </div>
      <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{summary}</p>
      <div className="mt-4 flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
        <span className="inline-flex items-center gap-1"><Clock3 className="h-4 w-4" />{readTime}</span>
        <span>Updated {updatedAt}</span>
      </div>
    </article>
  )
}
