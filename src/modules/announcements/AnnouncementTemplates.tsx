import { motion } from 'framer-motion'
import { LayoutTemplate, Eye } from 'lucide-react'

const templates = [
  { title: 'Emergency Notice', description: 'Rapid incident communication with actionable guidance.', category: 'Critical' },
  { title: 'Academic Memo', description: 'Structured updates for faculty and student advisories.', category: 'Academic' },
  { title: 'Maintenance Advisory', description: 'Planned system downtime and service expectations.', category: 'Operations' },
  { title: 'Security Alert', description: 'Security awareness notice with urgent steps.', category: 'Security' },
  { title: 'Holiday Announcement', description: 'Institutional calendar and schedule changes.', category: 'Community' },
  { title: 'General News', description: 'Broad updates for all audiences.', category: 'General' },
]

interface AnnouncementTemplatesProps {
  isDark?: boolean
}

export default function AnnouncementTemplates({ isDark = false }: AnnouncementTemplatesProps) {
  return (
    <div className="grid gap-4 xl:grid-cols-2">
      {templates.map((template) => (
        <motion.div key={template.title} whileHover={{ y: -3 }} className={`rounded-[24px] border p-5 shadow-sm ${isDark ? 'border-slate-700/50 bg-slate-800/30' : 'border-slate-200 bg-white'}`}>
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className={`flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.24em] ${isDark ? 'text-amber-400' : 'text-amber-600'}`}>
                <LayoutTemplate size={16} /> Template
              </div>
              <h3 className={`mt-3 text-lg font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>{template.title}</h3>
              <p className={`mt-2 text-sm leading-6 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{template.description}</p>
            </div>
            <span className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] ${isDark ? 'border-slate-600/50 bg-slate-700/40 text-slate-400' : 'border-slate-200 bg-slate-50 text-slate-600'}`}>{template.category}</span>
          </div>
          <div className="mt-5 flex items-center gap-2">
            <button type="button" className={`rounded-full border px-3 py-2 text-sm font-medium ${isDark ? 'border-slate-600/50 bg-slate-800/40 text-slate-300' : 'border-slate-200 bg-white text-slate-700'}`}>Use template</button>
            <button type="button" className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-3 py-2 text-sm font-semibold text-white"><Eye size={16} /> Preview</button>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
