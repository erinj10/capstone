import { motion } from 'framer-motion'
import { ocrSchedules } from './mockData'

export default function OCRSchedule() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="rounded-[24px] border border-slate-200/80 bg-white/80 p-5 shadow-[0_20px_80px_-24px_rgba(17,24,39,0.2)] backdrop-blur-xl"
    >
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-slate-900">OCR schedule</h3>
        <p className="text-sm text-slate-600">Incoming document batches and processing windows.</p>
      </div>
      <div className="space-y-3">
        {ocrSchedules.map((item) => (
          <div key={item.id} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-slate-900">{item.documentName}</p>
                <p className="mt-1 text-sm text-slate-600">{item.ocrType} • {item.estimatedDuration}</p>
              </div>
              <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${item.status === 'Running' ? 'bg-sky-100 text-sky-700' : item.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' : item.status === 'Failed' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'}`}>
                {item.status}
              </span>
            </div>
            <p className="mt-3 text-sm text-slate-600">{item.scheduledDate}</p>
          </div>
        ))}
      </div>
    </motion.section>
  )
}
