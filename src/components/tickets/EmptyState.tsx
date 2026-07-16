import { AlertCircle, RefreshCw } from 'lucide-react'

interface EmptyStateProps {
  title: string
  description: string
  actionLabel: string
  onAction: () => void
}

export default function EmptyState({ title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div className="rounded-[28px] border border-dashed border-slate-700 bg-slate-900/70 p-8 text-center shadow-[0_20px_60px_-35px_rgba(2,6,23,0.8)] backdrop-blur-xl">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-500/15 text-amber-300">
        <AlertCircle className="h-7 w-7" />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-slate-100">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">{description}</p>
      <button type="button" onClick={onAction} className="mt-5 inline-flex items-center gap-2 rounded-full bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400">
        <RefreshCw className="h-4 w-4" /> {actionLabel}
      </button>
    </div>
  )
}
