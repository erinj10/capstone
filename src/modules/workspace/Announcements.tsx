import { motion } from 'framer-motion'
import { Bookmark, Paperclip, Share2, Sparkles } from 'lucide-react'

const announcements = [
  {
    title: 'Quarterly document retention reminder',
    author: 'Dr. Maria Santos',
    department: 'Registrar Office',
    date: 'Today · 09:30',
    priority: 'High',
    attachments: 2,
    relatedDocs: 'Retention policy v2',
  },
  {
    title: 'Faculty memo review window opens',
    author: 'Rhea Bautista',
    department: 'Admissions',
    date: 'Yesterday · 16:00',
    priority: 'Medium',
    attachments: 1,
    relatedDocs: 'Faculty memo pack',
  },
]

interface AnnouncementsProps {
  isLoading?: boolean
}

export default function Announcements({ isLoading = false }: AnnouncementsProps) {
  return (
    <section className="rounded-[28px] border border-slate-200/80 bg-white/80 p-4 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Announcements</h3>
          <p className="text-sm text-slate-600">Department updates, reminders, and collaboration notes.</p>
        </div>
        <button type="button" className="rounded-2xl bg-slate-900 px-3 py-2 text-sm font-semibold text-white">
          Post update
        </button>
      </div>

      <div className="space-y-3">
        {isLoading ? (
          <div className="rounded-[20px] border border-slate-200 bg-slate-50/70 p-4 text-sm text-slate-500">
            Loading announcements…
          </div>
        ) : (
          announcements.map((item, index) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.04 }}
            className="rounded-[24px] border border-slate-200 bg-slate-50/70 p-4"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="font-semibold text-slate-900">{item.title}</h4>
                  <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${item.priority === 'High' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'}`}>
                    {item.priority}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-600">By {item.author} · {item.department}</p>
                <p className="mt-1 text-sm text-slate-500">Posted {item.date}</p>
              </div>
              <div className="flex gap-2">
                <button type="button" className="rounded-full border border-slate-200 bg-white p-2 text-slate-600">
                  <Bookmark className="h-4 w-4" />
                </button>
                <button type="button" className="rounded-full border border-slate-200 bg-white p-2 text-slate-600">
                  <Share2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-600">
              <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1">
                <Paperclip className="h-4 w-4" />
                {item.attachments} attachments
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1">
                <Sparkles className="h-4 w-4" />
                {item.relatedDocs}
              </span>
            </div>
          </motion.article>
          ))
        )}
      </div>
    </section>
  )
}
