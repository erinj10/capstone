import { Plus } from 'lucide-react'

interface FloatingActionButtonProps {
  onClick: () => void
}

export default function FloatingActionButton({ onClick }: FloatingActionButtonProps) {
  return (
    <button type="button" onClick={onClick} className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-[0_18px_40px_-12px_rgba(15,23,42,0.45)] transition hover:scale-[1.03] hover:bg-slate-800">
      <Plus className="h-4 w-4" /> New ticket
    </button>
  )
}
