import { motion } from 'framer-motion'
import type { TicketStatus } from '../../modules/tickets/mockData'

interface TicketStatusBadgeProps {
  status: TicketStatus
}

const styles: Record<TicketStatus, string> = {
  Open: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
  'In Progress': 'bg-sky-50 text-sky-700 ring-1 ring-sky-200',
  'Waiting for User': 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',
  Escalated: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200',
  Resolved: 'bg-violet-50 text-violet-700 ring-1 ring-violet-200',
  Closed: 'bg-slate-100 text-slate-700 ring-1 ring-slate-200',
}

export default function TicketStatusBadge({ status }: TicketStatusBadgeProps) {
  return (
    <motion.span
      initial={{ scale: 0.96, opacity: 0.8 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.2 }}
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] ${styles[status]}`}
    >
      {status}
    </motion.span>
  )
}
