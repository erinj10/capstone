import { Paperclip, UserCircle2 } from 'lucide-react'
import { tickets } from './mockData'

export default function TicketDetails({ ticketId }: { ticketId: string }) {
  const ticket = tickets.find((item) => item.id === ticketId) ?? tickets[0]

  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-950/80">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-yellow-600">{ticket.id}</p>
            <h2 className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">{ticket.subject}</h2>
          </div>
          <div className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white">{ticket.status}</div>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-950/70">
            <p className="text-sm text-slate-500 dark:text-slate-400">Category</p>
            <p className="mt-1 font-semibold text-slate-900 dark:text-white">{ticket.category}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-950/70">
            <p className="text-sm text-slate-500 dark:text-slate-400">Priority</p>
            <p className="mt-1 font-semibold text-slate-900 dark:text-white">{ticket.priority}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-950/70">
            <p className="text-sm text-slate-500 dark:text-slate-400">Assigned to</p>
            <p className="mt-1 font-semibold text-slate-900 dark:text-white">{ticket.assignedTo}</p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">Conversation timeline</h3>
          <div className="mt-4 space-y-3">
            {[
              { author: 'A. Dela Cruz', text: 'Thanks for reporting this. We’re reviewing the queue state and verifying the recent upload event.', time: '12:10 PM' },
              { author: 'You', text: 'The issue appears after the latest OCR batch. Could you confirm if the queue is expected to recover automatically?', time: '12:34 PM' },
              { author: 'A. Dela Cruz', text: 'We’ve noted the issue and outlined a temporary workaround for the next upload cycle.', time: '1:00 PM' },
            ].map((item) => (
              <div key={item.time} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-950/70">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <UserCircle2 className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                    <span className="font-semibold text-slate-800 dark:text-white">{item.author}</span>
                  </div>
                  <span className="text-sm text-slate-500 dark:text-slate-400">{item.time}</span>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-950/80">
            <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-yellow-600">
              <Paperclip className="h-4 w-4" />
              Attachments
            </div>
            <div className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <div className="rounded-2xl bg-slate-50 px-3 py-2 dark:bg-slate-900/70">screenshot-queue.png (placeholder)</div>
              <div className="rounded-2xl bg-slate-50 px-3 py-2 dark:bg-slate-900/70">ocr-log-export.csv (placeholder)</div>
            </div>
          </div>

          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-950/80">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Status history</h3>
            <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-700 dark:bg-slate-900/70">Open — Created 06/10/2026</div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-700 dark:bg-slate-900/70">In Progress — Assigned to support</div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-700 dark:bg-slate-900/70">Waiting — Awaiting admin confirmation</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
