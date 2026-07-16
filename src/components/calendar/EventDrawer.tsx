import { motion } from 'framer-motion'
import { X, Copy, Trash2, Download, Clock3, Users, FileText, Sparkles, Check, Plus } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import type { CalendarEvent } from '../../modules/calendar/mockData'

interface EventDrawerProps {
  event: CalendarEvent
  open: boolean
  onClose: () => void
  onDelete?: (eventId: string) => void
  onDuplicate?: (event: CalendarEvent) => void
}

export default function EventDrawer({ event, open, onClose, onDelete, onDuplicate }: EventDrawerProps) {
  const [copied, setCopied] = useState(false)
  const [statusMessage, setStatusMessage] = useState<string | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState<{ title: string; description: string; category: string; department: string }>({
    title: event.title,
    description: event.description,
    category: event.category,
    department: event.department,
  })

  useEffect(() => {
    setDraft({
      title: event.title,
      description: event.description,
      category: event.category,
      department: event.department,
    })
    setIsEditing(false)
  }, [event])

  const summaryText = useMemo(() => [
    `Event: ${event.title}`,
    `Date: ${event.start.toLocaleString()}`,
    `Category: ${event.category}`,
    `Department: ${event.department}`,
    `Participants: ${event.participants.join(', ') || 'None'}`,
  ].join('\n'), [event])

  if (!open) return null

  const handleCopy = async () => {
    await navigator.clipboard.writeText(summaryText)
    setCopied(true)
    setStatusMessage('Event details copied to clipboard.')
    setTimeout(() => setCopied(false), 1800)
  }

  const handleExport = () => {
    const blob = new Blob([summaryText], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${event.title.toLowerCase().replace(/\s+/g, '-') || 'event'}.txt`
    link.click()
    URL.revokeObjectURL(url)
    setStatusMessage('Event summary exported as a text file.')
  }

  const handleDelete = () => {
    onDelete?.(event.id)
    setStatusMessage('Event removed from the calendar view.')
    onClose()
  }

  const handleDuplicate = () => {
    onDuplicate?.(event)
    setStatusMessage('Event duplicated into the calendar list.')
    onClose()
  }

  const handleSaveEdit = () => {
    setIsEditing(false)
    setStatusMessage('Event details updated locally for this view.')
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.aside
        initial={{ y: 20, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 20, opacity: 0, scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 240, damping: 24 }}
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-[30px] border border-slate-200 bg-white shadow-[0_30px_80px_rgba(15,23,42,0.24)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="border-b border-slate-200 bg-[linear-gradient(135deg,_#fffef7_0%,_#fff8e8_100%)] p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-white/80 px-3 py-1 text-sm font-semibold text-amber-700">
                <Sparkles className="h-4 w-4" />
                Event details
              </div>
              <h3 className="mt-3 text-2xl font-semibold text-slate-900">{draft.title}</h3>
              <p className="mt-2 text-sm text-slate-600">A focused view of the selected calendar item and its supporting context.</p>
            </div>
            <button type="button" onClick={onClose} className="rounded-full border border-slate-200 bg-white p-2 text-slate-600 transition hover:bg-slate-50">
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-6">
          {statusMessage && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700">
              {statusMessage}
            </div>
          )}
          {isEditing ? (
            <div className="rounded-[24px] border border-amber-200 bg-amber-50/80 p-4 shadow-sm">
              <div className="space-y-3">
                <label className="block text-sm font-semibold text-slate-700">
                  Title
                  <input
                    value={draft.title}
                    onChange={(e) => setDraft((current) => ({ ...current, title: e.target.value }))}
                    className="mt-1 w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none ring-0"
                  />
                </label>
                <label className="block text-sm font-semibold text-slate-700">
                  Description
                  <textarea
                    value={draft.description}
                    onChange={(e) => setDraft((current) => ({ ...current, description: e.target.value }))}
                    rows={4}
                    className="mt-1 w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none ring-0"
                  />
                </label>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block text-sm font-semibold text-slate-700">
                    Category
                    <input
                      value={draft.category}
                      onChange={(e) => setDraft((current) => ({ ...current, category: e.target.value }))}
                      className="mt-1 w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none ring-0"
                    />
                  </label>
                  <label className="block text-sm font-semibold text-slate-700">
                    Department
                    <input
                      value={draft.department}
                      onChange={(e) => setDraft((current) => ({ ...current, department: e.target.value }))}
                      className="mt-1 w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none ring-0"
                    />
                  </label>
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button type="button" onClick={() => setIsEditing(false)} className="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700">
                    Cancel
                  </button>
                  <button type="button" onClick={handleSaveEdit} className="rounded-2xl bg-slate-900 px-3 py-2 text-sm font-semibold text-white">
                    Save changes
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="rounded-[24px] border border-slate-200 bg-slate-50/80 p-4">
                <p className="text-sm leading-6 text-slate-700">{draft.description}</p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-[22px] border border-slate-200 bg-white p-4 shadow-sm">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Date & time</p>
                  <p className="mt-2 text-sm font-semibold text-slate-900">{event.start.toLocaleString()}</p>
                </div>
                <div className="rounded-[22px] border border-slate-200 bg-white p-4 shadow-sm">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Category</p>
                  <p className="mt-2 text-sm font-semibold text-slate-900">{draft.category}</p>
                </div>
              </div>
            </>
          )}

          <div className="rounded-[24px] border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <FileText className="h-4 w-4 text-amber-500" />
              Related documents
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {event.relatedDocuments.map((item) => (
                <span key={item} className="rounded-full bg-slate-100 px-2.5 py-1 text-sm text-slate-700">{item}</span>
              ))}
            </div>
          </div>

          <div className="rounded-[24px] border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <Users className="h-4 w-4 text-amber-500" />
              Participants
            </div>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {event.participants.map((person) => (
                <li key={person} className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-amber-400" />
                  {person}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[24px] border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <Clock3 className="h-4 w-4 text-amber-500" />
              Reminder settings
            </div>
            <p className="mt-3 text-sm text-slate-600">Reminder before event: {event.reminderMinutes} minutes</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-slate-200 bg-slate-50/70 p-6">
          <button type="button" onClick={() => setIsEditing((value) => !value)} className="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">
            {isEditing ? 'Editing' : 'Edit'}
          </button>
          <button type="button" onClick={handleDuplicate} className="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">
            <span className="flex items-center gap-2"><Plus className="h-4 w-4" />Duplicate</span>
          </button>
          <button type="button" onClick={handleCopy} className="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">
            <span className="flex items-center gap-2">{copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}Copy</span>
          </button>
          <button type="button" onClick={handleExport} className="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">
            <span className="flex items-center gap-2"><Download className="h-4 w-4" />Export</span>
          </button>
          <button type="button" onClick={handleDelete} className="rounded-2xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-700 transition hover:bg-rose-100">
            <span className="flex items-center gap-2"><Trash2 className="h-4 w-4" />Delete</span>
          </button>
        </div>
      </motion.aside>
    </motion.div>
  )
}
