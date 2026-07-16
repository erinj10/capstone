interface AnnouncementCardProps {
  title: string
  category: string
  priority: 'High' | 'Medium' | 'Low'
  publishedAt: string
  details: string
}

export default function AnnouncementCard({ title, category, priority, publishedAt, details }: AnnouncementCardProps) {
  const priorityStyles: Record<string, string> = {
    High: 'bg-rose-100 text-rose-700',
    Medium: 'bg-amber-100 text-amber-700',
    Low: 'bg-emerald-100 text-emerald-700',
  }

  return (
    <article className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-950/80">
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500 dark:bg-slate-800 dark:text-slate-300">{category}</span>
        <span className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] ${priorityStyles[priority]}`}>{priority}</span>
      </div>
      <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{details}</p>
      <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">Published {publishedAt}</p>
    </article>
  )
}
