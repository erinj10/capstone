import { PlayCircle } from 'lucide-react'

interface TutorialCardProps {
  title: string
  description: string
  duration: string
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  category: string
  badge: string
}

export default function TutorialCard({ title, description, duration, difficulty, category, badge }: TutorialCardProps) {
  return (
    <article className="overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-700 dark:bg-slate-950/80">
      <div className="h-32 bg-[radial-gradient(circle_at_top_left,_rgba(250,204,21,0.25),_transparent_55%),linear-gradient(135deg,_#fef3c7_0%,_#fefefe_100%)] dark:bg-slate-900/80" />
      <div className="p-5">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-slate-900 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white dark:bg-slate-800">{badge}</span>
          <span className="text-sm text-slate-500 dark:text-slate-300">{duration}</span>
        </div>
        <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
          <span className="rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-900 dark:text-slate-200">{category}</span>
          <span className="rounded-full bg-yellow-100 px-3 py-1 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-300">{difficulty}</span>
        </div>
        <button type="button" className="mt-5 inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white dark:bg-slate-800">
          <PlayCircle className="h-4 w-4" />
          Watch
        </button>
      </div>
    </article>
  )
}
