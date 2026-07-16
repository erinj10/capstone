import { Eye, PencilLine, ShieldCheck } from 'lucide-react'
import type { Ticket } from '../../modules/help/mockData'

interface TicketTableProps {
  tickets: Ticket[]
  onView: (id: string) => void
}

export default function TicketTable({ tickets, onView }: TicketTableProps) {
  const statusStyles: Record<Ticket['status'], string> = {
    Open: 'bg-amber-100 text-amber-700',
    'In Progress': 'bg-sky-100 text-sky-700',
    Waiting: 'bg-slate-100 text-slate-700',
    Resolved: 'bg-emerald-100 text-emerald-700',
    Closed: 'bg-slate-200 text-slate-700',
  }

  return (
    <div className="overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-950/80">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-sm dark:divide-slate-700">
          <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:bg-slate-900 dark:text-slate-300">
            <tr>
              <th className="px-4 py-3">Ticket ID</th>
              <th className="px-4 py-3">Subject</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Priority</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Created</th>
              <th className="px-4 py-3">Assigned</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-700 dark:bg-slate-950/90">
            {tickets.map((ticket) => (
              <tr key={ticket.id} className="align-top text-slate-700 dark:text-slate-200">
                <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">{ticket.id}</td>
                <td className="px-4 py-3">{ticket.subject}</td>
                <td className="px-4 py-3">{ticket.category}</td>
                <td className="px-4 py-3">{ticket.priority}</td>
                <td className="px-4 py-3"><span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[ticket.status]}`}>{ticket.status}</span></td>
                <td className="px-4 py-3">{ticket.createdAt}</td>
                <td className="px-4 py-3">{ticket.assignedTo}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => onView(ticket.id)} className="rounded-full border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-900/70" aria-label={`View ${ticket.id}`}><Eye className="h-4 w-4" /></button>
                    <button type="button" className="rounded-full border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-900/70" aria-label={`Edit ${ticket.id}`}><PencilLine className="h-4 w-4" /></button>
                    <button type="button" className="rounded-full border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-900/70" aria-label={`Close ${ticket.id}`}><ShieldCheck className="h-4 w-4" /></button>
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
