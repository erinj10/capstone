import { motion } from 'framer-motion'
import { PencilLine, Copy, Trash2 } from 'lucide-react'
import type { Announcement } from '../../pages/super-admin/AnnouncementCenter'

interface DraftAnnouncementsProps {
  drafts: Announcement[]
  onContinueEditing: (announcement: Announcement) => void
  onDuplicate: (announcement: Announcement) => void
  onDelete: (announcement: Announcement) => void
  isDark?: boolean
}

export default function DraftAnnouncements({ drafts, onContinueEditing, onDuplicate, onDelete, isDark = false }: DraftAnnouncementsProps) {
  if (!drafts.length) {
    return <div className={`rounded-[24px] border-2 border-dashed p-10 text-center text-sm ${isDark ? 'border-slate-700/50 bg-slate-800/20 text-slate-400' : 'border-slate-300 bg-slate-50/70 text-slate-600'}`}>No drafts pending review.</div>
  }

  return (
    <div className="grid gap-4 xl:grid-cols-2">
      {drafts.map((draft) => (
        <motion.div key={draft.id} whileHover={{ y: -3 }} className={`rounded-[24px] border p-5 shadow-sm ${isDark ? 'border-slate-700/50 bg-slate-800/30' : 'border-slate-200 bg-white'}`}>
          <div className="flex items-center justify-between">
            <div>
              <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>{draft.title}</h3>
              <p className={`mt-1 text-sm ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>Last edited {draft.publishDate}</p>
            </div>
            <span className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] ${isDark ? 'border-amber-500/50 bg-amber-500/15 text-amber-300' : 'border-amber-200 bg-amber-50 text-amber-700'}`}>Draft</span>
          </div>
          <p className={`mt-3 text-sm leading-6 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{draft.preview}</p>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => onContinueEditing(draft)} className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-3 py-2 text-sm font-semibold text-white">
              <PencilLine size={16} /> Continue editing
            </button>
            <button type="button" onClick={() => onDuplicate(draft)} className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-medium ${isDark ? 'border-slate-600/50 bg-slate-800/40 text-slate-300' : 'border-slate-200 bg-white text-slate-700'}`}>
              <Copy size={16} /> Duplicate
            </button>
            <button type="button" onClick={() => onDelete(draft)} className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-medium ${isDark ? 'border-rose-600/30 bg-rose-500/10 text-rose-400' : 'border-rose-200 bg-rose-50 text-rose-700'}`}>
              <Trash2 size={16} /> Delete
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
