import { AnimatePresence, motion } from 'framer-motion'
import { Bug, CircleHelp, MessageSquareText, Plus, Search, Send } from 'lucide-react'
import { useState } from 'react'
import type { HelpSectionKey } from '../../modules/help/mockData'

interface FloatingActionButtonProps {
  onSelect: (section: HelpSectionKey) => void
}

export default function FloatingActionButton({ onSelect }: FloatingActionButtonProps) {
  const [open, setOpen] = useState(false)

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2">
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="flex flex-col gap-2">
            {[
              { label: 'Submit Ticket', section: 'tickets' as HelpSectionKey, icon: MessageSquareText },
              { label: 'Report Bug', section: 'report-bug' as HelpSectionKey, icon: Bug },
              { label: 'Contact Support', section: 'contact-support' as HelpSectionKey, icon: CircleHelp },
              { label: 'Search Help', section: 'knowledge-base' as HelpSectionKey, icon: Search },
              { label: 'Send Feedback', section: 'feedback' as HelpSectionKey, icon: Send },
            ].map((item) => {
              const Icon = item.icon
              return (
                <button key={item.label} type="button" onClick={() => { onSelect(item.section); setOpen(false) }} className="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-lg dark:border-slate-700 dark:bg-slate-950/90 dark:text-slate-200">
                  <Icon className="h-4 w-4 text-yellow-500" />
                  {item.label}
                </button>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>
      <button type="button" onClick={() => setOpen((value) => !value)} className="rounded-full bg-slate-900 p-4 text-white shadow-xl transition hover:scale-105">
        <Plus className={`h-5 w-5 transition ${open ? 'rotate-45' : ''}`} />
      </button>
    </div>
  )
}
