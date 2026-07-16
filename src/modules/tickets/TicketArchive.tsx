import { ArchiveRestore, Clock3 } from 'lucide-react'
import type { TicketRecord } from './mockData'

interface TicketArchiveProps {
  tickets: TicketRecord[]
}

export default function TicketArchive({ tickets }: TicketArchiveProps) {
  return (
    <div className="rounded-[28px] border border-slate-800/70 bg-slate-900/80 p-4 shadow-[0_20px_70px_-35px_rgba(2,6,23,0.9)] backdrop-blur-xl">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-100">
        <ArchiveRestore className="h-4 w-4 text-amber-400" /> Archived tickets
      </div>
      <div className="mt-4 space-y-3">
        {tickets.map((ticket) => (
          <div key={ticket.id} className="rounded-[20px] border border-slate-800 bg-slate-950/80 p-3">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-slate-100">{ticket.subject}</p>
                <p className="mt-1 text-xs text-slate-500">{ticket.id} • {ticket.department}</p>
              </div>
              <div className="rounded-full bg-slate-800/80 px-3 py-1 text-xs font-semibold text-slate-300">{ticket.priority}</div>
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
              <Clock3 className="h-3.5 w-3.5" /> {ticket.lastUpdated}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
