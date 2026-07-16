import { useState } from 'react'
import { Plus, CalendarPlus, Bot, BellRing, ClipboardCheck } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface FloatingActionButtonProps {
  onCreateEvent: () => void
}

export default function FloatingActionButton({ onCreateEvent }: FloatingActionButtonProps) {
  const [open, setOpen] = useState(false)

  const actions = [
    { label: 'Create Event', icon: CalendarPlus, onClick: onCreateEvent },
    { label: 'Schedule OCR', icon: Bot, onClick: () => undefined },
    { label: 'Add Reminder', icon: BellRing, onClick: () => undefined },
    { label: 'Schedule Approval', icon: ClipboardCheck, onClick: () => undefined },
  ]

  return (
    <div className="fixed bottom-6 right-6 z-30 flex flex-col items-end gap-2">
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} className="flex flex-col gap-2">
            {actions.map((action) => (
              <button key={action.label} type="button" className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-lg" onClick={action.onClick}>
                <action.icon className="h-4 w-4 text-amber-500" />
                {action.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      <button type="button" onClick={() => setOpen((value) => !value)} className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-900 text-white shadow-[0_18px_45px_-12px_rgba(17,24,39,0.5)] transition hover:scale-105" aria-label="Open calendar actions">
        <Plus className={`h-6 w-6 transition ${open ? 'rotate-45' : ''}`} />
      </button>
    </div>
  )
}
