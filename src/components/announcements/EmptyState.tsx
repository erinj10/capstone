import { Megaphone } from 'lucide-react'

interface EmptyStateProps {
  title: string
  description: string
  isDark?: boolean
}

export default function EmptyState({ title, description, isDark = false }: EmptyStateProps) {
  return (
    <div className={`flex flex-col items-center justify-center rounded-[28px] border-2 border-dashed px-8 py-14 text-center ${isDark ? 'border-slate-700/50 bg-slate-800/20' : 'border-slate-300 bg-slate-50/80'}`}>
      <div className={`rounded-full p-4 ${isDark ? 'bg-amber-500/20 text-amber-400' : 'bg-amber-100 text-amber-600'}`}>
        <Megaphone size={24} />
      </div>
      <h3 className={`mt-4 text-lg font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>{title}</h3>
      <p className={`mt-2 max-w-md text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{description}</p>
    </div>
  )
}
