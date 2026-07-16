import { motion } from 'framer-motion'
import { X } from 'lucide-react'

interface WorkspaceDrawerProps {
  open: boolean
  title: string
  children: React.ReactNode
  onClose: () => void
}

export default function WorkspaceDrawer({ open, title, children, onClose }: WorkspaceDrawerProps) {
  if (!open) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex justify-end bg-slate-950/50 p-3"
    >
      <motion.aside
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        className="h-full w-full max-w-md rounded-[28px] border border-slate-200 bg-white p-4 shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
          <button type="button" onClick={onClose} className="rounded-full border border-slate-200 p-2 text-slate-600">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-4 overflow-y-auto">{children}</div>
      </motion.aside>
    </motion.div>
  )
}
