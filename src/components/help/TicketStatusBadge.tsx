interface TicketStatusBadgeProps {
  status: 'Open' | 'In Progress' | 'Waiting' | 'Resolved' | 'Closed'
}

export default function TicketStatusBadge({ status }: TicketStatusBadgeProps) {
  const styles: Record<string, string> = {
    Open: 'bg-amber-100 text-amber-700',
    'In Progress': 'bg-sky-100 text-sky-700',
    Waiting: 'bg-slate-100 text-slate-700',
    Resolved: 'bg-emerald-100 text-emerald-700',
    Closed: 'bg-slate-200 text-slate-700',
  }

  return <span className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}>{status}</span>
}
