import { Plus } from 'lucide-react'

interface InternalNotesProps {
  notes: Array<{ id: string; author: string; date: string; content: string }>
  onAddNote: () => void
}

export default function InternalNotes({ notes, onAddNote }: InternalNotesProps) {
  return (
    <div className="rounded-[22px] border border-slate-800 bg-slate-900/80 p-3">
      <div className="flex items-center justify-between gap-2">
        <div className="text-sm font-semibold text-slate-100">Internal notes</div>
        <button type="button" onClick={onAddNote} className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/70 px-3 py-2 text-sm text-slate-300 hover:bg-slate-700/70">
          <Plus className="h-4 w-4" /> Add note
        </button>
      </div>
      <div className="mt-3 space-y-2">
        {notes.length > 0 ? notes.map((note) => (
          <div key={note.id} className="rounded-2xl border border-slate-800 bg-slate-950/80 p-3 text-sm text-slate-400">
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold text-slate-100">{note.author}</span>
              <span className="text-xs text-slate-500">{note.date}</span>
            </div>
            <p className="mt-2 text-sm">{note.content}</p>
          </div>
        )) : <p className="text-sm text-slate-500">No notes yet. Add one to keep the support thread organized.</p>}
      </div>
    </div>
  )
}
