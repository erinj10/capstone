import { ArrowLeft, Edit3, Send, X } from 'lucide-react'
import AnnouncementTypeBadge from '../../components/announcements/AnnouncementTypeBadge'
import type { Announcement } from '../../pages/super-admin/AnnouncementCenter'

interface AnnouncementPreviewProps {
  announcement: Announcement
  onClose: () => void
  onEdit: () => void
  isDark?: boolean
}

export default function AnnouncementPreview({ announcement, onClose, onEdit, isDark = false }: AnnouncementPreviewProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-3 sm:p-6">
      <div className={`max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-[32px] border shadow-[0_35px_120px_-40px_rgba(15,23,42,0.3)] ${isDark ? 'border-slate-700/50 bg-slate-900/50' : 'border-slate-200 bg-white'}`}>
        <div className={`flex items-center justify-between border-b px-5 py-4 ${isDark ? 'border-slate-700/50 bg-slate-800/30' : 'border-slate-200 bg-slate-50/80'}`}>
          <div>
            <p className={`text-sm font-semibold uppercase tracking-[0.3em] ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>Preview</p>
            <h2 className={`text-xl font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>{announcement.title}</h2>
          </div>
          <button type="button" onClick={onClose} className={`rounded-full p-2 ${isDark ? 'text-slate-500 hover:bg-slate-700/50' : 'text-slate-400 hover:bg-slate-200'}`} aria-label="Close preview">
            <X size={20} />
          </button>
        </div>

        <div className="max-h-[calc(90vh-90px)] overflow-y-auto">
          <div className="overflow-hidden">
            <div className="h-40 bg-[radial-gradient(circle_at_top_left,_rgba(250,204,21,0.35),_transparent_40%),linear-gradient(135deg,_#111827_0%,_#374151_100%)]" />
            <div className={`p-6 sm:p-8 ${isDark ? 'bg-slate-800/20' : ''}`}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <AnnouncementTypeBadge type={announcement.type} />
                    <span className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] ${isDark ? 'border-slate-600/50 bg-slate-700/40 text-slate-400' : 'border-slate-200 bg-slate-50 text-slate-600'}`}>{announcement.priority}</span>
                  </div>
                  <h2 className={`mt-3 text-3xl font-semibold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>{announcement.title}</h2>
                  {announcement.subtitle && <p className={`mt-2 text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{announcement.subtitle}</p>}
                </div>
                <div className={`rounded-[20px] border p-4 text-sm ${isDark ? 'border-slate-600/50 bg-slate-700/30 text-slate-300' : 'border-slate-200 bg-slate-50 text-slate-600'}`}>
                  <p><span className={`font-semibold ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>Author:</span> {announcement.author}</p>
                  <p><span className={`font-semibold ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>Published:</span> {announcement.publishDate}</p>
                  <p><span className={`font-semibold ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>Audience:</span> {announcement.audience}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {announcement.tags.map((tag) => (
                  <span key={tag} className={`rounded-full border px-3 py-1 text-sm ${isDark ? 'border-slate-600/50 bg-slate-700/30 text-slate-400' : 'border-slate-200 bg-slate-50 text-slate-600'}`}>#{tag}</span>
                ))}
              </div>

              <article className={`prose prose-slate mt-6 max-w-none text-sm leading-8 ${isDark ? 'text-slate-400' : 'text-slate-700'}`}>
                <p>{announcement.content}</p>
              </article>

              <div className={`mt-8 rounded-[24px] border p-4 text-sm ${isDark ? 'border-slate-600/50 bg-slate-700/30 text-slate-400' : 'border-slate-200 bg-slate-50 text-slate-600'}`}>
                <p className={`font-semibold ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>Attachments</p>
                <p className="mt-2">Placeholder block for future document uploads, images, and linked resources.</p>
              </div>
            </div>
          </div>
        </div>

        <div className={`flex items-center justify-between border-t px-5 py-4 ${isDark ? 'border-slate-700/50 bg-slate-800/30' : 'border-slate-200 bg-slate-50/80'}`}>
          <button type="button" onClick={onClose} className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium ${isDark ? 'border-slate-600/50 bg-slate-800/40 text-slate-300' : 'border-slate-200 bg-white text-slate-700'}`}>
            <ArrowLeft size={16} /> Close
          </button>
          <div className="flex items-center gap-2">
            <button type="button" onClick={onEdit} className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium ${isDark ? 'border-slate-600/50 bg-slate-800/40 text-slate-300' : 'border-slate-200 bg-white text-slate-700'}`}>
              <Edit3 size={16} /> Edit
            </button>
            <button type="button" className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-4 py-2 text-sm font-semibold text-white">
              <Send size={16} /> Publish
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
