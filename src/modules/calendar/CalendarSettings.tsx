import { AnimatePresence, motion } from 'framer-motion'
import { BellRing, CalendarDays, Check, Clock3, Globe2, Settings2, Sparkles, X } from 'lucide-react'
import { useEffect, useState } from 'react'

interface CalendarSettingsProps {
  open: boolean
  onClose: () => void
  settings: {
    defaultView: string
    workingHours: string
    weekStart: string
    timezone: string
    notifications: string
    reminders: string
  }
  onSettingsChange: (settings: CalendarSettingsProps['settings']) => void
}

export default function CalendarSettings({ open, onClose, settings, onSettingsChange }: CalendarSettingsProps) {
  const [draft, setDraft] = useState(settings)

  useEffect(() => {
    setDraft(settings)
  }, [settings, open])

  if (!open) return null

  const updateField = (field: keyof typeof draft, value: string) => {
    setDraft((current) => ({ ...current, [field]: value }))
  }

  const handleSave = () => {
    onSettingsChange(draft)
    onClose()
  }

  const fields = [
    {
      key: 'defaultView',
      label: 'Default view',
      icon: CalendarDays,
      type: 'select' as const,
      options: ['Month', 'Week', 'Day'],
    },
    {
      key: 'workingHours',
      label: 'Working hours',
      icon: Clock3,
      type: 'text' as const,
    },
    {
      key: 'weekStart',
      label: 'Week start',
      icon: CalendarDays,
      type: 'select' as const,
      options: ['Monday', 'Sunday'],
    },
    {
      key: 'timezone',
      label: 'Time zone',
      icon: Globe2,
      type: 'select' as const,
      options: ['Asia/Manila', 'UTC', 'Asia/Singapore'],
    },
    {
      key: 'notifications',
      label: 'Notifications',
      icon: BellRing,
      type: 'select' as const,
      options: ['15 mins before', '30 mins before', '1 hour before'],
    },
    {
      key: 'reminders',
      label: 'Reminders',
      icon: Sparkles,
      type: 'select' as const,
      options: ['Daily summary', 'Weekly digest', 'None'],
    },
  ]

  return (
    <AnimatePresence>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm" onClick={onClose}>
        <motion.div initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 16, opacity: 0 }} className="w-full max-w-3xl rounded-[30px] border border-slate-200 bg-white p-6 shadow-[0_30px_80px_rgba(15,23,42,0.24)]" onClick={(event) => event.stopPropagation()}>
          <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-5">
            <div className="flex items-start gap-3">
              <div className="rounded-2xl bg-amber-100 p-2.5 text-amber-700">
                <Settings2 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-600">Calendar settings</p>
                <h3 className="mt-1 text-2xl font-semibold text-slate-900">Workspace preferences</h3>
                <p className="mt-2 text-sm text-slate-600">Shape the calendar experience for faster planning and cleaner coordination.</p>
              </div>
            </div>
            <button type="button" onClick={onClose} className="rounded-full border border-slate-200 p-2 text-slate-600 transition hover:border-slate-300 hover:bg-slate-50">
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
            <div className="space-y-3">
              {fields.map(({ key, label, icon: Icon, type, options }) => (
                <label key={key} className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 px-3 py-3">
                  <div className="flex items-center gap-2.5 text-sm text-slate-700">
                    <div className="rounded-xl bg-white p-2 text-slate-600 shadow-sm">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="font-medium">{label}</span>
                  </div>
                  {type === 'select' ? (
                    <select value={draft[key as keyof typeof draft]} onChange={(event) => updateField(key as keyof typeof draft, event.target.value)} className="min-w-[150px] rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-900 outline-none">
                      {options?.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input value={draft[key as keyof typeof draft]} onChange={(event) => updateField(key as keyof typeof draft, event.target.value)} className="w-36 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-900 outline-none" />
                  )}
                </label>
              ))}
            </div>

            <div className="rounded-[24px] border border-amber-200 bg-gradient-to-br from-amber-50 to-white p-4 shadow-sm">
              <div className="flex items-center gap-2 text-sm font-semibold text-amber-700">
                <Sparkles className="h-4 w-4" />
                Preview
              </div>
              <div className="mt-4 space-y-3 rounded-2xl border border-white/70 bg-white/80 p-4 shadow-inner">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Today’s rhythm</p>
                  <h4 className="mt-1 text-lg font-semibold text-slate-900">{draft.defaultView} view • {draft.weekStart}</h4>
                </div>
                <div className="space-y-2 text-sm text-slate-600">
                  <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2">
                    <span>Hours</span>
                    <span className="font-semibold text-slate-900">{draft.workingHours}</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2">
                    <span>Timezone</span>
                    <span className="font-semibold text-slate-900">{draft.timezone}</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2">
                    <span>Alerts</span>
                    <span className="font-semibold text-slate-900">{draft.notifications}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
            <p className="text-sm text-slate-500">Changes apply instantly to the calendar workspace.</p>
            <div className="flex gap-2">
              <button type="button" onClick={onClose} className="rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
                Cancel
              </button>
              <button type="button" onClick={handleSave} className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800">
                <Check className="h-4 w-4" />
                Save changes
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
