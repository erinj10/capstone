import { motion } from 'framer-motion'
import { Archive, MessageSquareMore, X } from 'lucide-react'
import type { TicketPriority, TicketRecord, TicketStatus } from '../../modules/tickets/mockData'
import TicketPriorityBadge from './TicketPriorityBadge'
import TicketReplyBox from './TicketReplyBox'
import TicketStatusBadge from './TicketStatusBadge'

interface TicketDrawerProps {
  ticket: TicketRecord
  onClose: () => void
  onStatusChange: (ticketId: string, nextStatus: TicketStatus) => void
  onPriorityChange: (ticketId: string, nextPriority: TicketPriority) => void
  onArchive: (ticketId: string) => void
  onCloseTicket: (ticketId: string) => void
  onReopen: (ticketId: string) => void
  onAddNote: (ticketId: string) => void
}

export default function TicketDrawer({ ticket, onClose, onStatusChange, onPriorityChange, onArchive, onCloseTicket, onReopen }: TicketDrawerProps) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 p-0 backdrop-blur-sm">
      <motion.aside initial={{ x: 320, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 320, opacity: 0 }} transition={{ type: 'spring', stiffness: 180, damping: 24 }} className="h-full w-full max-w-2xl overflow-y-auto border-l border-slate-800 bg-slate-950/95 p-5 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">Quick view</p>
            <h3 className="mt-2 text-2xl font-semibold text-slate-100">{ticket.subject}</h3>
          </div>
          <button type="button" className="rounded-full border border-slate-700 bg-slate-900/70 p-2 text-slate-300 hover:bg-slate-800" onClick={onClose} aria-label="Close drawer">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <TicketStatusBadge status={ticket.status} />
          <TicketPriorityBadge priority={ticket.priority} />
          <span className="rounded-full bg-slate-800/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">{ticket.category}</span>
        </div>
        <div className="mt-4 rounded-[24px] border border-slate-800 bg-slate-900/70 p-4 text-sm text-slate-400">
          <p>{ticket.description}</p>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-[20px] border border-slate-800 bg-slate-900/80 p-3">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Requester</p>
            <p className="mt-2 font-semibold text-slate-100">{ticket.submittedBy}</p>
          </div>
          <div className="rounded-[20px] border border-slate-800 bg-slate-900/80 p-3">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Department</p>
            <p className="mt-2 font-semibold text-slate-100">{ticket.department}</p>
          </div>
        </div>
        <div className="mt-4 rounded-[24px] border border-slate-800 bg-slate-900/80 p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-100">
            <MessageSquareMore className="h-4 w-4 text-amber-400" /> Conversation
          </div>
          <div className="mt-3 space-y-2">
            {ticket.conversation.map((message) => (
              <div key={message.id} className={`rounded-[18px] px-3 py-3 text-sm ${message.side === 'right' ? 'bg-amber-500/15 text-amber-100' : 'border border-slate-800 bg-slate-950/80 text-slate-300'}`}>
                <div className="flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.24em] opacity-70">
                  <span>{message.author}</span>
                  <span>{message.timestamp}</span>
                </div>
                <p className="mt-2">{message.message}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-4 rounded-[24px] border border-slate-800 bg-slate-900/80 p-4">
          <TicketReplyBox onSend={() => undefined} />
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" className="rounded-full border border-slate-700 bg-slate-800/70 px-3 py-2 text-sm text-slate-300 hover:bg-slate-700/70" onClick={() => onStatusChange(ticket.id, 'Waiting for User')}>Waiting for user</button>
            <button type="button" className="rounded-full border border-slate-700 bg-slate-800/70 px-3 py-2 text-sm text-slate-300 hover:bg-slate-700/70" onClick={() => onPriorityChange(ticket.id, 'High')}>Set high</button>
            <button type="button" className="rounded-full border border-slate-700 bg-slate-800/70 px-3 py-2 text-sm text-slate-300 hover:bg-slate-700/70" onClick={() => onArchive(ticket.id)}><Archive className="mr-2 inline h-4 w-4" />Archive</button>
            {ticket.status === 'Closed' ? <button type="button" className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-300 hover:bg-emerald-500/20" onClick={() => onReopen(ticket.id)}>Reopen</button> : <button type="button" className="rounded-full border border-slate-700 bg-slate-800/70 px-3 py-2 text-sm text-slate-300 hover:bg-slate-700/70" onClick={() => onCloseTicket(ticket.id)}>Close</button>}
          </div>
        </div>
      </motion.aside>
    </motion.div>
  )
}
