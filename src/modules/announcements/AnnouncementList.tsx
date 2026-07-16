import { motion } from 'framer-motion'
import { Archive, Copy, Eye, Pin, Trash2, UploadCloud } from 'lucide-react'
import AnnouncementTypeBadge from '../../components/announcements/AnnouncementTypeBadge'
import type { Announcement } from '../../pages/super-admin/AnnouncementCenter'

interface AnnouncementListProps {
  announcements: Announcement[]
  viewMode: 'cards' | 'table'
  selectedIds: string[]
  onSelect: (id: string) => void
  onPreview: (announcement: Announcement) => void
  onEdit: (announcement: Announcement) => void
  onDuplicate: (announcement: Announcement) => void
  onDelete: (announcement: Announcement) => void
  onPin: (announcement: Announcement) => void
  isDark?: boolean
}

export default function AnnouncementList({ announcements, viewMode, selectedIds, onSelect, onPreview, onEdit, onDuplicate, onDelete, onPin, isDark = false }: AnnouncementListProps) {
  const isSelected = (id: string) => selectedIds.includes(id)

  if (viewMode === 'table') {
    return (
      <div className={`overflow-hidden rounded-[24px] border ${isDark ? 'border-slate-700/50 bg-slate-800/30' : 'border-slate-200/80 bg-white/80'} shadow-sm`}>
        <div className={`grid grid-cols-[1.3fr_0.8fr_0.8fr_0.7fr_0.6fr] gap-3 px-4 py-3 text-xs font-semibold uppercase tracking-[0.24em] ${isDark ? 'border-slate-700/50 bg-slate-900/40 text-slate-400' : 'border-slate-200 bg-slate-50 text-slate-500'}`}>
          <div>Title</div>
          <div>Audience</div>
          <div>Status</div>
          <div>Type</div>
          <div>Actions</div>
        </div>
        {announcements.map((announcement) => (
          <div key={announcement.id} className={`grid grid-cols-[1.3fr_0.8fr_0.8fr_0.7fr_0.6fr] gap-3 border-t px-4 py-4 text-sm ${isDark ? 'border-slate-700/50 text-slate-300' : 'border-slate-200 text-slate-600'}`}>
            <div>
              <button type="button" onClick={() => onPreview(announcement)} className={`font-semibold hover:text-amber-600 ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>{announcement.title}</button>
              <p className={`mt-1 ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>{announcement.author} • {announcement.department}</p>
            </div>
            <div className={isDark ? 'text-slate-400' : 'text-slate-600'}>{announcement.audience}</div>
            <div className={isDark ? 'text-slate-400' : 'text-slate-600'}>{announcement.status}</div>
            <div><AnnouncementTypeBadge type={announcement.type} /></div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => onPreview(announcement)} className={`rounded-full p-2 hover:bg-slate-100 ${isDark ? 'text-slate-500 hover:bg-slate-700/50' : 'text-slate-500'}`} aria-label={`Preview ${announcement.title}`}><Eye size={16} /></button>
              <button type="button" onClick={() => onEdit(announcement)} className={`rounded-full p-2 hover:bg-slate-100 ${isDark ? 'text-slate-500 hover:bg-slate-700/50' : 'text-slate-500'}`} aria-label={`Edit ${announcement.title}`}><Copy size={16} /></button>
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid gap-4 xl:grid-cols-2">
      {announcements.map((announcement) => (
        <motion.article
          key={announcement.id}
          layout
          whileHover={{ y: -4, scale: 1.01 }}
          className={`rounded-[24px] border p-5 shadow-[0_20px_70px_-35px_rgba(15,23,42,0.25)] backdrop-blur-xl transition ${isSelected(announcement.id) ? isDark ? 'border-amber-500/50 ring-2 ring-amber-500/20' : 'border-amber-400 ring-2 ring-amber-100' : isDark ? 'border-slate-700/50 bg-slate-800/30' : 'border-slate-200/80 bg-white/85'}`}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <AnnouncementTypeBadge type={announcement.type} />
                {announcement.pinned && <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] ${isDark ? 'bg-amber-500/15 text-amber-300' : 'bg-amber-100 text-amber-700'}`}>Pinned</span>}
              </div>
              <h3 className={`mt-3 text-lg font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>{announcement.title}</h3>
            </div>
            <input type="checkbox" checked={isSelected(announcement.id)} onChange={() => onSelect(announcement.id)} aria-label={`Select ${announcement.title}`} className="mt-1 h-4 w-4 rounded" />
          </div>

          <p className={`mt-3 line-clamp-3 text-sm leading-6 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{announcement.preview}</p>

          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            <span className={`rounded-full px-2.5 py-1 ${isDark ? 'bg-slate-700/50 text-slate-400' : 'bg-slate-100 text-slate-500'}`}>{announcement.audience}</span>
            <span className={`rounded-full px-2.5 py-1 ${isDark ? 'bg-slate-700/50 text-slate-400' : 'bg-slate-100 text-slate-500'}`}>{announcement.author}</span>
            <span className={`rounded-full px-2.5 py-1 ${isDark ? 'bg-slate-700/50 text-slate-400' : 'bg-slate-100 text-slate-500'}`}>{announcement.department}</span>
            {announcement.attachments > 0 && (
              <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 ${isDark ? 'bg-slate-700/50 text-slate-400' : 'bg-slate-100 text-slate-500'}`}>
                <UploadCloud size={12} /> {announcement.attachments} files
              </span>
            )}
          </div>

          <div className={`mt-5 flex items-center justify-between border-t pt-4 text-sm ${isDark ? 'border-slate-700/50 text-slate-400' : 'border-slate-200 text-slate-500'}`}>
            <div>
              <p className={`font-medium ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>{announcement.publishDate}</p>
              <p className="text-xs uppercase tracking-[0.24em]">{announcement.status}</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => onPin(announcement)} className={`rounded-full p-2 ${isDark ? 'text-slate-500 hover:bg-slate-700/50' : 'text-slate-500 hover:bg-slate-100'}`} aria-label={`Pin ${announcement.title}`}><Pin size={16} /></button>
              <button type="button" onClick={() => onPreview(announcement)} className={`rounded-full p-2 ${isDark ? 'text-slate-500 hover:bg-slate-700/50' : 'text-slate-500 hover:bg-slate-100'}`} aria-label={`Preview ${announcement.title}`}><Eye size={16} /></button>
              <button type="button" onClick={() => onEdit(announcement)} className={`rounded-full p-2 ${isDark ? 'text-slate-500 hover:bg-slate-700/50' : 'text-slate-500 hover:bg-slate-100'}`} aria-label={`Edit ${announcement.title}`}><Copy size={16} /></button>
              <button type="button" onClick={() => onDelete(announcement)} className={`rounded-full p-2 ${isDark ? 'text-rose-600 hover:bg-rose-500/10' : 'text-rose-500 hover:bg-rose-50'}`} aria-label={`Delete ${announcement.title}`}><Trash2 size={16} /></button>
              <button type="button" onClick={() => onDuplicate(announcement)} className={`rounded-full p-2 ${isDark ? 'text-slate-500 hover:bg-slate-700/50' : 'text-slate-500 hover:bg-slate-100'}`} aria-label={`Duplicate ${announcement.title}`}><Archive size={16} /></button>
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  )
}
