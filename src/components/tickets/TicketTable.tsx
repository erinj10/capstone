import { Archive, ChevronRight, Eye, ShieldCheck, Sparkles } from 'lucide-react'
import TicketPriorityBadge from './TicketPriorityBadge'
import TicketStatusBadge from './TicketStatusBadge'
import type { TicketPriority, TicketRecord, TicketStatus } from '../../modules/tickets/mockData'

interface TicketTableProps {
  tickets: TicketRecord[]
  onView: (ticket: TicketRecord) => void
  onStatusChange: (ticketId: string, nextStatus: TicketStatus) => void
  onPriorityChange: (ticketId: string, nextPriority: TicketPriority) => void
  onArchive: (ticketId: string) => void
  onClose: (ticketId: string) => void
  onReopen: (ticketId: string) => void
}

export default function TicketTable({ tickets, onView, onStatusChange, onPriorityChange, onArchive, onClose, onReopen }: TicketTableProps) {
  return (
    <div className="overflow-hidden rounded-[24px] border border-slate-800/70 bg-slate-900/80 shadow-[0_20px_70px_-35px_rgba(2,6,23,0.9)] backdrop-blur-xl">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-800 text-sm">
          <thead className="bg-slate-800/80 text-left text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
            <tr>
              <th className="px-4 py-3">Ticket</th>
              <th className="px-4 py-3">Subject</th>
              <th className="px-4 py-3">Requester</th>
              <th className="px-4 py-3">Department</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Priority</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Updated</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 bg-slate-900/70">
            {tickets.map((ticket) => (
              <tr key={ticket.id} className="transition hover:bg-slate-800/70">
                <td className="px-4 py-4">
                  <div>
                    <p className="font-semibold text-slate-100">{ticket.id}</p>
                    <p className="mt-1 text-xs text-slate-400">{ticket.role}</p>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div>
                    <p className="font-medium text-slate-100">{ticket.subject}</p>
                    <p className="mt-1 line-clamp-2 text-xs text-slate-400">{ticket.description}</p>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-500/15 text-sm font-semibold text-amber-300">{ticket.submittedBy.split(' ').map((word) => word[0]).join('').slice(0, 2)}</div>
                    <div>
                      <p className="font-medium text-slate-100">{ticket.submittedBy}</p>
                      <p className="text-xs text-slate-400">{ticket.tags[0] ?? 'queue'}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4 text-slate-300">{ticket.department}</td>
                <td className="px-4 py-4 text-slate-300">{ticket.category}</td>
                <td className="px-4 py-4"><TicketPriorityBadge priority={ticket.priority} /></td>
                <td className="px-4 py-4"><TicketStatusBadge status={ticket.status} /></td>
                <td className="px-4 py-4 text-slate-300">{ticket.lastUpdated}</td>
                <td className="px-4 py-4">
                  <div className="flex flex-wrap gap-2">
                    <button type="button" onClick={() => onView(ticket)} className="rounded-full border border-slate-700/70 bg-slate-800/70 p-2 text-slate-300 transition hover:border-amber-400/40 hover:bg-amber-500/10 hover:text-amber-300" aria-label={`View ${ticket.id}`}><Eye className="h-4 w-4" /></button>
                    <button type="button" onClick={() => onStatusChange(ticket.id, ticket.status === 'Closed' ? 'Open' : 'In Progress')} className="rounded-full border border-slate-700/70 bg-slate-800/70 p-2 text-slate-300 transition hover:border-amber-400/40 hover:bg-amber-500/10 hover:text-amber-300" aria-label={`Change status for ${ticket.id}`}><Sparkles className="h-4 w-4" /></button>
                    <button type="button" onClick={() => onPriorityChange(ticket.id, ticket.priority === 'Critical' ? 'Low' : 'Critical')} className="rounded-full border border-slate-700/70 bg-slate-800/70 p-2 text-slate-300 transition hover:border-amber-400/40 hover:bg-amber-500/10 hover:text-amber-300" aria-label={`Change priority for ${ticket.id}`}><ShieldCheck className="h-4 w-4" /></button>
                    <button type="button" onClick={() => onArchive(ticket.id)} className="rounded-full border border-slate-700/70 bg-slate-800/70 p-2 text-slate-300 transition hover:border-amber-400/40 hover:bg-amber-500/10 hover:text-amber-300" aria-label={`Archive ${ticket.id}`}><Archive className="h-4 w-4" /></button>
                    <button type="button" onClick={() => ticket.status === 'Closed' ? onReopen(ticket.id) : onClose(ticket.id)} className="rounded-full border border-slate-700/70 bg-slate-800/70 p-2 text-slate-300 transition hover:border-amber-400/40 hover:bg-amber-500/10 hover:text-amber-300" aria-label={`Close ${ticket.id}`}><ChevronRight className="h-4 w-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
