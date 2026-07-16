import type { TicketPriority } from '../../modules/tickets/mockData'

interface TicketPriorityBadgeProps {
  priority: TicketPriority
}

const styles: Record<TicketPriority, string> = {
  Low: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
  Medium: 'bg-sky-50 text-sky-700 ring-1 ring-sky-200',
  High: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',
  Critical: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200',
}

export default function TicketPriorityBadge({ priority }: TicketPriorityBadgeProps) {
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] ${styles[priority]}`}>{priority}</span>
}
