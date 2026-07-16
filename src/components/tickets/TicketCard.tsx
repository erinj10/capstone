import { Archive, ChevronRight, Eye, ShieldCheck, Sparkles } from 'lucide-react'
import TicketPriorityBadge from './TicketPriorityBadge'
import TicketStatusBadge from './TicketStatusBadge'
import type { TicketPriority, TicketRecord, TicketStatus } from '../../modules/tickets/mockData'

interface TicketCardProps {
  ticket: TicketRecord
  onView: () => void
  onStatusChange: (ticketId: string, nextStatus: TicketStatus) => void
  onPriorityChange: (ticketId: string, nextPriority: TicketPriority) => void
  onArchive: (ticketId: string) => void
  onClose: (ticketId: string) => void
  onReopen: (ticketId: string) => void
}

export default function TicketCard({ ticket, onView, onStatusChange, onPriorityChange, onArchive, onClose, onReopen }: TicketCardProps) {
  return (
    <div className="rounded-[24px] border border-slate-800/70 bg-slate-900/80 p-4 shadow-[0_20px_60px_-35px_rgba(2,6,23,0.9)] backdrop-blur-xl">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-100">{ticket.id}</p>
          <p className="mt-1 text-sm text-slate-400">{ticket.subject}</p>
        </div>
        <TicketStatusBadge status={ticket.status} />
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <TicketPriorityBadge priority={ticket.priority} />
        <span className="rounded-full bg-slate-800/80 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">{ticket.category}</span>
      </div>
      <div className="mt-3 text-sm text-slate-400">
        <p>{ticket.submittedBy} • {ticket.department}</p>
        <p className="mt-1">{ticket.lastUpdated}</p>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={onView} className="rounded-full border border-slate-700/70 bg-slate-800/70 px-3 py-2 text-sm text-slate-300 hover:bg-slate-700/70"><Eye className="mr-2 inline h-4 w-4" />View</button>
        <button type="button" onClick={() => onStatusChange(ticket.id, 'In Progress')} className="rounded-full border border-slate-700/70 bg-slate-800/70 px-3 py-2 text-sm text-slate-300 hover:bg-slate-700/70"><Sparkles className="mr-2 inline h-4 w-4" />Status</button>
        <button type="button" onClick={() => onPriorityChange(ticket.id, 'Critical')} className="rounded-full border border-slate-700/70 bg-slate-800/70 px-3 py-2 text-sm text-slate-300 hover:bg-slate-700/70"><ShieldCheck className="mr-2 inline h-4 w-4" />Priority</button>
        <button type="button" onClick={() => onArchive(ticket.id)} className="rounded-full border border-slate-700/70 bg-slate-800/70 px-3 py-2 text-sm text-slate-300 hover:bg-slate-700/70"><Archive className="mr-2 inline h-4 w-4" />Archive</button>
        <button type="button" onClick={() => ticket.status === 'Closed' ? onReopen(ticket.id) : onClose(ticket.id)} className="rounded-full border border-slate-700/70 bg-slate-800/70 px-3 py-2 text-sm text-slate-300 hover:bg-slate-700/70"><ChevronRight className="mr-2 inline h-4 w-4" />{ticket.status === 'Closed' ? 'Reopen' : 'Close'}</button>
      </div>
    </div>
  )
}
