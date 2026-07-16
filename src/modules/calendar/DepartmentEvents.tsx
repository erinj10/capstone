import { motion } from 'framer-motion'
import { departmentEvents } from './mockData'

export default function DepartmentEvents() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="rounded-[24px] border border-slate-200/80 bg-white/80 p-5 shadow-[0_20px_80px_-24px_rgba(17,24,39,0.2)] backdrop-blur-xl"
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Department events</h3>
          <p className="text-sm text-slate-600">Workflow-oriented gatherings and collaboration blocks.</p>
        </div>
      </div>
      <div className="space-y-3">
        {departmentEvents.map((item) => (
          <div key={item.id} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-slate-900">{item.title}</p>
                <p className="mt-1 text-sm text-slate-600">{item.department} • {item.organizer}</p>
              </div>
              <span className="rounded-full bg-slate-900 px-2.5 py-1 text-xs font-semibold text-white">{item.status}</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2 text-sm text-slate-600">
              <span>{item.date}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
              <span>{item.time}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
              <span>{item.participants} participants</span>
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  )
}
