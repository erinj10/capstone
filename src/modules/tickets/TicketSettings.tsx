import { Settings2, ShieldCheck, Sparkles } from 'lucide-react'

export default function TicketSettings() {
  return (
    <div className="rounded-[28px] border border-slate-800/70 bg-slate-900/80 p-4 shadow-[0_20px_70px_-35px_rgba(2,6,23,0.9)] backdrop-blur-xl">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-100">
        <Settings2 className="h-4 w-4 text-amber-400" /> Queue settings
      </div>
      <div className="mt-4 space-y-3">
        {[
          { title: 'Auto-triage rules', detail: 'Open requests are grouped by urgency and category.' },
          { title: 'Escalation policies', detail: 'Critical issues with storage and security concerns are prioritized.' },
          { title: 'Response templates', detail: 'Ready-to-use notes for the most common request types.' },
        ].map((item) => (
          <div key={item.title} className="rounded-[20px] border border-slate-800 bg-slate-950/80 p-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-amber-400" />
              <p className="text-sm font-semibold text-slate-100">{item.title}</p>
            </div>
            <p className="mt-2 text-sm text-slate-400">{item.detail}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-[20px] border border-emerald-500/25 bg-emerald-500/10 p-3 text-sm text-emerald-300">
        <div className="flex items-center gap-2 font-semibold">
          <ShieldCheck className="h-4 w-4" /> Backend-ready
        </div>
        <p className="mt-2">The module is structured to accept real APIs later without changing the UI contract.</p>
      </div>
    </div>
  )
}
