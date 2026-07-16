import { useState } from 'react'
import { motion } from 'framer-motion'
import { FilePlus2, FolderPlus, MessageSquarePlus, Plus, UsersRound, ClipboardList } from 'lucide-react'

const actions = [
  { label: 'Share file', icon: FilePlus2 },
  { label: 'Create folder', icon: FolderPlus },
  { label: 'Post announcement', icon: MessageSquarePlus },
  { label: 'Invite member', icon: UsersRound },
  { label: 'Create task', icon: ClipboardList },
]

export default function FloatingActionButton() {
  const [isOpen, setIsOpen] = useState(false)

  const handleAction = () => setIsOpen(false)

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2">
      <motion.div
        initial={false}
        animate={{ opacity: isOpen ? 1 : 0, y: isOpen ? 0 : 8, pointerEvents: isOpen ? 'auto' : 'none' }}
        className="flex flex-col gap-2 rounded-[24px] border border-slate-200/80 bg-white/90 p-2 shadow-xl backdrop-blur dark:border-slate-700 dark:bg-slate-900/95"
      >
        {actions.map((action, index) => {
          const Icon = action.icon
          return (
            <motion.button
              key={action.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: isOpen ? 1 : 0, y: isOpen ? 0 : 8 }}
              transition={{ delay: index * 0.03 }}
              type="button"
              onClick={handleAction}
              className="flex items-center gap-2 rounded-2xl px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              <Icon className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
              {action.label}
            </motion.button>
          )
        })}
      </motion.div>
      <motion.button
        whileTap={{ scale: 0.98 }}
        type="button"
        aria-label="Open workspace actions"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((value) => !value)}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-900 text-white shadow-lg ring-1 ring-slate-200/70 transition hover:bg-yellow-500 hover:text-slate-950 dark:bg-yellow-500 dark:text-slate-950 dark:hover:bg-yellow-400"
      >
        <Plus className={`h-6 w-6 transition-transform ${isOpen ? 'rotate-45' : 'rotate-0'}`} />
      </motion.button>
    </div>
  )
}
