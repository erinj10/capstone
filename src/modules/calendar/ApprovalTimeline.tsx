import { motion } from 'framer-motion'
import { approvalSteps } from './mockData'

export default function ApprovalTimeline() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="rounded-[24px] border border-slate-200/80 bg-white/80 p-5 shadow-[0_20px_80px_-24px_rgba(17,24,39,0.2)] backdrop-blur-xl"
    >
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-slate-900">Approval timeline</h3>
        <p className="text-sm text-slate-600">Multi-stage review and sign-off health.</p>
      </div>
      <div className="space-y-4">
        {approvalSteps.map((step) => (
          <div key={step.id} className="relative pl-6">
            <div className="absolute left-0 top-2 h-3 w-3 rounded-full border-2 border-slate-300 bg-white" />
            <div className="absolute left-[5px] top-5 h-full w-px bg-slate-200" />
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3">
              <div className="flex items-center justify-between gap-3">
                <p className="font-semibold text-slate-900">{step.label}</p>
                <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${step.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' : step.status === 'In Review' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-700'}`}>
                  {step.status}
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-600">{step.detail}</p>
              <p className="mt-2 text-sm text-slate-500">{step.date}</p>
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  )
}
