import { motion } from 'framer-motion'
import { Archive, MessageSquareMore, ShieldCheck, Sparkles } from 'lucide-react'
import TicketPriorityBadge from '../../components/tickets/TicketPriorityBadge'
import TicketReplyBox from '../../components/tickets/TicketReplyBox'
import TicketStatusBadge from '../../components/tickets/TicketStatusBadge'
import InternalNotes from '../../components/tickets/InternalNotes'
import AttachmentViewer from '../../components/tickets/AttachmentViewer'
import TicketTimeline from '../../components/tickets/TicketTimeline'
import type { TicketPriority, TicketRecord, TicketStatus } from './mockData'

interface TicketConversationProps {
  ticket: TicketRecord
  onStatusChange: (ticketId: string, nextStatus: TicketStatus) => void
  onPriorityChange: (ticketId: string, nextPriority: TicketPriority) => void
  onArchive: (ticketId: string) => void
  onClose: (ticketId: string) => void
  onReopen: (ticketId: string) => void
  onAddNote: (ticketId: string) => void
}

export default function TicketConversation({ ticket, onStatusChange, onPriorityChange, onArchive, onClose, onReopen, onAddNote }: TicketConversationProps) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-[28px] border border-slate-800/70 bg-slate-900/80 p-4 shadow-[0_20px_70px_-35px_rgba(2,6,23,0.9)] backdrop-blur-xl">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">Selected ticket</p>
          <h2 className="mt-2 text-xl font-semibold text-slate-100">{ticket.subject}</h2>
        </div>
        <div className="rounded-2xl border border-amber-500/25 bg-amber-500/10 p-2 text-amber-300">
          <ShieldCheck className="h-5 w-5" />
        </div>
      </div>

      <div className="mt-4 rounded-[24px] border border-slate-800 bg-slate-950/80 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <TicketStatusBadge status={ticket.status} />
          <TicketPriorityBadge priority={ticket.priority} />
          <span className="rounded-full bg-slate-800/80 px-3 py-1 text-xs font-semibold text-slate-300">{ticket.category}</span>
        </div>
        <dl className="mt-4 space-y-2 text-sm text-slate-400">
          <div className="flex items-center justify-between rounded-2xl bg-slate-900/70 px-3 py-2">
            <dt className="font-medium text-slate-500">Submitted by</dt>
            <dd className="font-semibold text-slate-100">{ticket.submittedBy}</dd>
          </div>
          <div className="flex items-center justify-between rounded-2xl bg-slate-900/70 px-3 py-2">
            <dt className="font-medium text-slate-500">Department</dt>
            <dd className="font-semibold text-slate-100">{ticket.department}</dd>
          </div>
          <div className="flex items-center justify-between rounded-2xl bg-slate-900/70 px-3 py-2">
            <dt className="font-medium text-slate-500">Last updated</dt>
            <dd className="font-semibold text-slate-100">{ticket.lastUpdated}</dd>
          </div>
        </dl>
      </div>

      <div className="mt-4 rounded-[24px] border border-slate-800 bg-slate-950/80 p-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-100">
          <MessageSquareMore className="h-4 w-4 text-amber-400" /> Conversation
        </div>
        <TicketTimeline ticket={ticket} />
      </div>

      <div className="mt-4 rounded-[24px] border border-slate-800 bg-slate-950/80 p-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-100">
          <Sparkles className="h-4 w-4 text-amber-400" /> Reply and actions
        </div>
        <TicketReplyBox onSend={() => undefined} />
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" className="rounded-full border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-slate-300 hover:bg-slate-800" onClick={() => onStatusChange(ticket.id, 'In Progress')}>Mark in progress</button>
          <button type="button" className="rounded-full border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-slate-300 hover:bg-slate-800" onClick={() => onPriorityChange(ticket.id, 'Critical')}>Set critical</button>
          <button type="button" className="rounded-full border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-slate-300 hover:bg-slate-800" onClick={() => onArchive(ticket.id)}><Archive className="mr-2 inline h-4 w-4" />Archive</button>
          {ticket.status === 'Closed' ? <button type="button" className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-300 hover:bg-emerald-500/20" onClick={() => onReopen(ticket.id)}>Reopen</button> : <button type="button" className="rounded-full border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-slate-300 hover:bg-slate-800" onClick={() => onClose(ticket.id)}>Close</button>}
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <InternalNotes notes={ticket.notes} onAddNote={() => onAddNote(ticket.id)} />
        <AttachmentViewer attachments={ticket.attachments} />
      </div>
    </motion.div>
  )
}
