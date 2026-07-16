import { AnimatePresence, motion } from 'framer-motion'
import { CalendarDays, Clock3, Sparkles, X } from 'lucide-react'
import { useEffect, useState } from 'react'

export type ModalMode = 'event' | 'reminder'

export interface CalendarEntryPayload {
  kind: 'event' | 'reminder'
  title: string
  department: string
  date: string
  time: string
  priority?: string
  status?: string
  location?: string
  recurrence?: string
  category?: string
  notes?: string
}

interface EventModalProps {
  open: boolean
  mode: ModalMode
  onClose: () => void
  onCreate: (payload: CalendarEntryPayload) => void
}

const today = new Date().toISOString().split('T')[0]

const eventDefaults = {
  title: '',
  department: '',
  date: today,
  time: '09:00',
  priority: 'High',
  status: 'Scheduled',
  location: '',
  notes: '',
}

const reminderDefaults = {
  title: '',
  department: '',
  date: today,
  time: '09:00',
  recurrence: 'Weekly',
  category: 'Workflow',
  notes: '',
}

export default function EventModal({ open, mode, onClose, onCreate }: EventModalProps) {
  const [formData, setFormData] = useState<Record<string, string>>(eventDefaults)

  useEffect(() => {
    setFormData(mode === 'event' ? eventDefaults : reminderDefaults)
  }, [mode, open])

  if (!open) return null

  const isEvent = mode === 'event'
  const accent = isEvent ? 'from-amber-500 to-orange-500' : 'from-sky-500 to-cyan-500'
  const titleLabel = isEvent ? 'Create event' : 'Create reminder'
  const titleText = isEvent ? 'Schedule a workflow event' : 'Plan a reminder for your team'

  const handleChange = (field: string, value: string) => {
    setFormData((current) => ({ ...current, [field]: value }))
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onCreate({
      kind: isEvent ? 'event' : 'reminder',
      title: formData.title,
      department: formData.department,
      date: formData.date,
      time: formData.time,
      ...(isEvent
        ? {
            priority: formData.priority,
            status: formData.status,
            location: formData.location,
            notes: formData.notes,
          }
        : {
            recurrence: formData.recurrence,
            category: formData.category,
            notes: formData.notes,
          }),
    })
    onClose()
  }

  return (
    <AnimatePresence>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm" onClick={onClose}>
        <motion.div initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 16, opacity: 0 }} className="w-full max-w-2xl rounded-[28px] border border-slate-200 bg-white p-6 shadow-2xl" onClick={(event) => event.stopPropagation()}>
          <div className={`rounded-[22px] bg-gradient-to-r ${accent} p-4 text-white`}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white/80">{titleLabel}</p>
                <h3 className="mt-2 text-2xl font-semibold">{titleText}</h3>
                <p className="mt-2 text-sm text-white/85">Create a polished entry for the calendar with the right timing and context.</p>
              </div>
              <button type="button" onClick={onClose} className="rounded-full border border-white/30 bg-white/10 p-2 text-white">
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <label className="block text-sm font-medium text-slate-700">
                <span className="mb-2 block">Title</span>
                <input required value={formData.title || ''} onChange={(event) => handleChange('title', event.target.value)} placeholder={isEvent ? 'Quarterly review meeting' : 'Reminder for approval packet'} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 outline-none ring-0 focus:border-slate-400" />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                <span className="mb-2 block">Department</span>
                <input required value={formData.department || ''} onChange={(event) => handleChange('department', event.target.value)} placeholder="Registrar Office" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 outline-none ring-0 focus:border-slate-400" />
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="block text-sm font-medium text-slate-700">
                <span className="mb-2 block">Date</span>
                <input required type="date" value={formData.date || ''} onChange={(event) => handleChange('date', event.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 outline-none ring-0 focus:border-slate-400" />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                <span className="mb-2 block">Time</span>
                <input required type="time" value={formData.time || ''} onChange={(event) => handleChange('time', event.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 outline-none ring-0 focus:border-slate-400" />
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {isEvent ? (
                <>
                  <label className="block text-sm font-medium text-slate-700">
                    <span className="mb-2 block">Priority</span>
                    <select value={formData.priority || 'High'} onChange={(event) => handleChange('priority', event.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 outline-none ring-0 focus:border-slate-400">
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                  </label>
                  <label className="block text-sm font-medium text-slate-700">
                    <span className="mb-2 block">Status</span>
                    <select value={formData.status || 'Scheduled'} onChange={(event) => handleChange('status', event.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 outline-none ring-0 focus:border-slate-400">
                      <option value="Scheduled">Scheduled</option>
                      <option value="In Review">In Review</option>
                      <option value="Pending">Pending</option>
                    </select>
                  </label>
                </>
              ) : (
                <>
                  <label className="block text-sm font-medium text-slate-700">
                    <span className="mb-2 block">Recurrence</span>
                    <select value={formData.recurrence || 'Weekly'} onChange={(event) => handleChange('recurrence', event.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 outline-none ring-0 focus:border-slate-400">
                      <option value="Daily">Daily</option>
                      <option value="Weekly">Weekly</option>
                      <option value="Monthly">Monthly</option>
                      <option value="Custom">Custom</option>
                    </select>
                  </label>
                  <label className="block text-sm font-medium text-slate-700">
                    <span className="mb-2 block">Category</span>
                    <input value={formData.category || ''} onChange={(event) => handleChange('category', event.target.value)} placeholder="Workflow" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 outline-none ring-0 focus:border-slate-400" />
                  </label>
                </>
              )}
            </div>

            {isEvent ? (
              <label className="block text-sm font-medium text-slate-700">
                <span className="mb-2 block">Location</span>
                <input value={formData.location || ''} onChange={(event) => handleChange('location', event.target.value)} placeholder="Conference Room A" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 outline-none ring-0 focus:border-slate-400" />
              </label>
            ) : null}

            <label className="block text-sm font-medium text-slate-700">
              <span className="mb-2 block">Notes</span>
              <textarea value={formData.notes || ''} onChange={(event) => handleChange('notes', event.target.value)} rows={3} placeholder="Add context, collaborators, or follow-up details" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 outline-none ring-0 focus:border-slate-400" />
            </label>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3 text-sm text-slate-600">
              <div className="flex items-center gap-2 font-semibold text-slate-700">
                <Sparkles className="h-4 w-4" />
                Preview
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-slate-700">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {formData.date || today}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-slate-700">
                  <Clock3 className="h-3.5 w-3.5" />
                  {formData.time || '09:00'}
                </span>
                <span className="rounded-full bg-white px-3 py-1 text-slate-700">{formData.department || 'Department'}</span>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button type="button" onClick={onClose} className="rounded-2xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700">Cancel</button>
              <button type="submit" className="rounded-2xl bg-slate-900 px-3 py-2 text-sm font-semibold text-white">Create {isEvent ? 'event' : 'reminder'}</button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
