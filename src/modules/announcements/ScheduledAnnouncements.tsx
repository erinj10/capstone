import { motion } from 'framer-motion'
import { CalendarClock, Send, Trash2 } from 'lucide-react'
import type { Announcement } from '../../pages/super-admin/AnnouncementCenter'

interface ScheduledAnnouncementsProps {
  scheduled: Announcement[]
  onEdit: (announcement: Announcement) => void
  onCancel: (announcement: Announcement) => void
  onPublish: (announcement: Announcement) => void
  isDark?: boolean
}

export default function ScheduledAnnouncements({ scheduled, onEdit, onCancel, onPublish, isDark = false }: ScheduledAnnouncementsProps) {
  if (!scheduled.length) {
    return <div className={`rounded-[24px] border-2 border-dashed p-10 text-center text-sm ${isDark ? 'border-slate-700/50 bg-slate-800/20 text-slate-400' : 'border-slate-300 bg-slate-50/70 text-slate-600'}`}>No scheduled announcements yet.</div>
  }

  return (
    <div className="grid gap-4 xl:grid-cols-2">
      {scheduled.map((item) => (
        <motion.div key={item.id} whileHover={{ y: -3 }} className={`rounded-[24px] border p-5 shadow-sm ${isDark ? 'border-slate-700/50 bg-slate-800/30' : 'border-slate-200 bg-white'}`}>
          <div className="flex items-center justify-between">
            <div>
              <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>{item.title}</h3>
              <p className={`mt-1 text-sm ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>{item.audience}</p>
            </div>
            <div className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] ${isDark ? 'border-sky-500/50 bg-sky-500/15 text-sky-300' : 'border-sky-200 bg-sky-50 text-sky-700'}`}>Scheduled</div>
          </div>
          <div className={`mt-4 rounded-2xl p-4 text-sm ${isDark ? 'bg-slate-700/30 text-slate-400' : 'bg-slate-50 text-slate-600'}`}>
            <div className={`flex items-center gap-2 font-semibold ${isDark ? 'text-slate-200' : 'text-slate-900'}`}><CalendarClock size={16} /> {item.publishDate}</div>
            <div className="mt-2 text-sm">Countdown placeholder: 02h 14m remaining</div>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => onEdit(item)} className={`rounded-full border px-3 py-2 text-sm font-medium ${isDark ? 'border-slate-600/50 bg-slate-800/40 text-slate-300' : 'border-slate-200 bg-white text-slate-700'}`}>Edit</button>
            <button type="button" onClick={() => onCancel(item)} className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-medium ${isDark ? 'border-rose-600/30 bg-rose-500/10 text-rose-400' : 'border-rose-200 bg-rose-50 text-rose-700'}`}><Trash2 size={16} /> Cancel</button>
            <button type="button" onClick={() => onPublish(item)} className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-3 py-2 text-sm font-semibold text-white"><Send size={16} /> Publish now</button>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
