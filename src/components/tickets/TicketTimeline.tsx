import { motion } from 'framer-motion'
import type { TicketRecord } from '../../modules/tickets/mockData'

interface TicketTimelineProps {
  ticket: TicketRecord
}

export default function TicketTimeline({ ticket }: TicketTimelineProps) {
  return (
    <div className="mt-4 space-y-3">
      {ticket.conversation.length > 0 ? ticket.conversation.map((message, index) => (
        <motion.div key={message.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.06 }} className={`flex ${message.side === 'right' ? 'justify-end' : 'justify-start'}`}>
          <div className={`max-w-[80%] rounded-[20px] px-3 py-3 text-sm shadow-sm ${message.side === 'right' ? 'bg-amber-500/15 text-amber-100' : 'border border-slate-800 bg-slate-950/80 text-slate-300'}`}>
            <div className="flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.24em] opacity-70">
              <span>{message.author}</span>
              <span>{message.timestamp}</span>
            </div>
            <p className="mt-2 leading-6">{message.message}</p>
          </div>
        </motion.div>
      )) : <p className="rounded-2xl border border-dashed border-slate-700 p-3 text-sm text-slate-500">No conversation history yet.</p>}
    </div>
  )
}
