import { Paperclip, Smile, SendHorizonal } from 'lucide-react'

interface TicketReplyBoxProps {
  onSend: () => void
}

export default function TicketReplyBox({ onSend }: TicketReplyBoxProps) {
  return (
    <div className="mt-4 rounded-[22px] border border-slate-800 bg-slate-950/80 p-3">
      <textarea className="min-h-[92px] w-full resize-none bg-transparent text-sm text-slate-200 outline-none placeholder:text-slate-500" placeholder="Write a reply to the requester..." aria-label="Reply to ticket" />
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button type="button" className="rounded-full border border-slate-700 bg-slate-900/70 p-2 text-slate-300 hover:bg-slate-800" aria-label="Attach file"><Paperclip className="h-4 w-4" /></button>
          <button type="button" className="rounded-full border border-slate-700 bg-slate-900/70 p-2 text-slate-300 hover:bg-slate-800" aria-label="Add emoji"><Smile className="h-4 w-4" /></button>
        </div>
        <button type="button" onClick={onSend} className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-3 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400">
          <SendHorizonal className="h-4 w-4" /> Send reply
        </button>
      </div>
    </div>
  )
}
