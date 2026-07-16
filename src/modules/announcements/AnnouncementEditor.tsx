import { useEffect, useState } from 'react'
import { AlertCircle, CalendarClock, ImagePlus, Paperclip, Save, Sparkles, UploadCloud } from 'lucide-react'
import AudienceSelector from '../../components/announcements/AudienceSelector'
import type { Announcement } from '../../pages/super-admin/AnnouncementCenter'

interface AnnouncementEditorProps {
  announcement?: Announcement
  onClose: () => void
  onSave: (payload: Partial<Announcement>) => void
  isDark?: boolean
}

const defaultDraft: Partial<Announcement> = {
  title: '',
  subtitle: '',
  preview: '',
  content: '',
  type: 'News',
  audience: 'Everyone',
  priority: 'High',
  tags: ['General'],
  attachments: 0,
  status: 'Draft',
  publishDate: 'Draft',
  author: 'Super Admin',
  department: 'Office of the President',
  pinned: false,
}

export default function AnnouncementEditor({ announcement, onClose, onSave, isDark = false }: AnnouncementEditorProps) {
  const [form, setForm] = useState<Partial<Announcement>>(defaultDraft)
  const [dirty, setDirty] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    if (announcement) {
      setForm(announcement)
    }
  }, [announcement])

  const updateField = (field: keyof Announcement, value: string | number | boolean | string[]) => {
    setForm((current) => ({ ...current, [field]: value }))
    setDirty(true)
  }

  const handleSubmit = (status: 'Draft' | 'Published' | 'Scheduled') => {
    setIsSaving(true)
    setTimeout(() => {
      onSave({ ...form, status })
      setIsSaving(false)
      onClose()
    }, 250)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-3 sm:p-6">
      <div className={`max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-[32px] border shadow-[0_35px_120px_-40px_rgba(15,23,42,0.3)] ${isDark ? 'border-slate-700/50 bg-slate-900/50' : 'border-slate-200 bg-white'}`}>
        <div className={`flex items-center justify-between border-b px-5 py-4 ${isDark ? 'border-slate-700/50 bg-slate-800/30' : 'border-slate-200 bg-slate-50/80'}`}>
          <div>
            <p className={`text-sm font-semibold uppercase tracking-[0.3em] ${isDark ? 'text-amber-400' : 'text-amber-600'}`}>Announcement Composer</p>
            <h2 className={`text-xl font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>{announcement ? 'Edit announcement' : 'Create announcement'}</h2>
          </div>
          <div className={`flex items-center gap-2 rounded-full border px-3 py-2 text-sm ${isDark ? 'border-slate-600/50 bg-slate-800/40 text-slate-400' : 'border-slate-200 bg-white text-slate-600'}`}>
            <AlertCircle size={16} /> {dirty ? 'Unsaved changes' : 'Auto-saved'}
          </div>
        </div>

        <div className={`grid max-h-[calc(90vh-90px)] gap-4 overflow-y-auto p-4 lg:grid-cols-[1.1fr_0.9fr] lg:p-6 ${isDark ? 'bg-slate-900/20' : ''}`}>
          <div className="space-y-4">
            <label className={`block rounded-[24px] border p-4 shadow-sm ${isDark ? 'border-slate-700/50 bg-slate-800/30' : 'border-slate-200 bg-white'}`}>
              <span className={`mb-2 block text-sm font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Title</span>
              <input value={form.title ?? ''} onChange={(event) => updateField('title', event.target.value)} className={`w-full rounded-2xl border px-3 py-2.5 text-sm outline-none focus:border-amber-500 ${isDark ? 'border-slate-600/50 bg-slate-700/30 text-white' : 'border-slate-200 bg-slate-50 text-slate-900'}`} placeholder="Enter a clear, engaging title" />
            </label>

            <label className={`block rounded-[24px] border p-4 shadow-sm ${isDark ? 'border-slate-700/50 bg-slate-800/30' : 'border-slate-200 bg-white'}`}>
              <span className={`mb-2 block text-sm font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Subtitle</span>
              <input value={form.subtitle ?? ''} onChange={(event) => updateField('subtitle', event.target.value)} className={`w-full rounded-2xl border px-3 py-2.5 text-sm outline-none focus:border-amber-500 ${isDark ? 'border-slate-600/50 bg-slate-700/30 text-white' : 'border-slate-200 bg-slate-50 text-slate-900'}`} placeholder="Optional supporting line" />
            </label>

            <label className={`block rounded-[24px] border p-4 shadow-sm ${isDark ? 'border-slate-700/50 bg-slate-800/30' : 'border-slate-200 bg-white'}`}>
              <span className={`mb-2 block text-sm font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Announcement Content</span>
              <textarea value={form.content ?? ''} onChange={(event) => updateField('content', event.target.value)} rows={10} className={`w-full rounded-2xl border px-3 py-3 text-sm outline-none focus:border-amber-500 ${isDark ? 'border-slate-600/50 bg-slate-700/30 text-white' : 'border-slate-200 bg-slate-50 text-slate-900'}`} placeholder="Draft your announcement in a polished, structured format" />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className={`rounded-[24px] border p-4 shadow-sm ${isDark ? 'border-slate-700/50 bg-slate-800/30' : 'border-slate-200 bg-white'}`}>
                <span className={`mb-2 block text-sm font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Announcement Type</span>
                <select value={form.type ?? 'News'} onChange={(event) => updateField('type', event.target.value)} className={`w-full rounded-2xl border px-3 py-2.5 text-sm ${isDark ? 'border-slate-600/50 bg-slate-700/30 text-white' : 'border-slate-200 bg-slate-50 text-slate-900'}`}>
                  {['News', 'Maintenance Notice', 'Security Alert', 'System Update', 'Academic Announcement', 'Emergency Notice'].map((option) => <option key={option} value={option}>{option}</option>)}
                </select>
              </label>

              <label className={`rounded-[24px] border p-4 shadow-sm ${isDark ? 'border-slate-700/50 bg-slate-800/30' : 'border-slate-200 bg-white'}`}>
                <span className={`mb-2 block text-sm font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Priority</span>
                <select value={form.priority ?? 'High'} onChange={(event) => updateField('priority', event.target.value)} className={`w-full rounded-2xl border px-3 py-2.5 text-sm ${isDark ? 'border-slate-600/50 bg-slate-700/30 text-white' : 'border-slate-200 bg-slate-50 text-slate-900'}`}>
                  {['Low', 'Medium', 'High', 'Critical'].map((option) => <option key={option} value={option}>{option}</option>)}
                </select>
              </label>
            </div>
          </div>

          <div className="space-y-4">
            <div className={`rounded-[24px] border p-4 shadow-sm ${isDark ? 'border-slate-700/50 bg-slate-800/30' : 'border-slate-200 bg-white'}`}>
              <div className={`flex items-center gap-2 text-sm font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                <Sparkles size={16} className="text-amber-500" /> Audience
              </div>
              <div className="mt-3">
                <AudienceSelector value={form.audience ?? 'Everyone'} onChange={(value) => updateField('audience', value)} />
              </div>
              {form.audience === 'Selected Departments' && (
                <div className={`mt-3 rounded-2xl border p-3 text-sm ${isDark ? 'border-slate-600/50 bg-slate-700/30 text-slate-300' : 'border-slate-200 bg-slate-50 text-slate-600'}`}>Select departments: Engineering, ICT, Student Affairs</div>
              )}
            </div>

            <label className={`block rounded-[24px] border p-4 shadow-sm ${isDark ? 'border-slate-700/50 bg-slate-800/30' : 'border-slate-200 bg-white'}`}>
              <span className={`mb-2 block text-sm font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Tags</span>
              <input value={(form.tags ?? []).join(', ')} onChange={(event) => updateField('tags', event.target.value.split(',').map((tag) => tag.trim()).filter(Boolean))} className={`w-full rounded-2xl border px-3 py-2.5 text-sm outline-none focus:border-amber-500 ${isDark ? 'border-slate-600/50 bg-slate-700/30 text-white' : 'border-slate-200 bg-slate-50 text-slate-900'}`} placeholder="General, Academic, IT" />
            </label>

            <div className={`rounded-[24px] border p-4 shadow-sm ${isDark ? 'border-slate-700/50 bg-slate-800/30' : 'border-slate-200 bg-white'}`}>
              <div className={`flex items-center gap-2 text-sm font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                <Paperclip size={16} /> Attachments & Banner
              </div>
              <div className="mt-3 space-y-3">
                <div className={`flex items-center gap-3 rounded-2xl border border-dashed p-3 text-sm ${isDark ? 'border-slate-600/50 bg-slate-700/20 text-slate-400' : 'border-slate-300 bg-slate-50 text-slate-600'}`}>
                  <UploadCloud size={16} className="text-amber-600" /> Drag and drop files or browse for attachments
                </div>
                <div className={`flex items-center gap-3 rounded-2xl border border-dashed p-3 text-sm ${isDark ? 'border-slate-600/50 bg-slate-700/20 text-slate-400' : 'border-slate-300 bg-slate-50 text-slate-600'}`}>
                  <ImagePlus size={16} className="text-amber-600" /> Banner image preview ready for future media integration
                </div>
              </div>
            </div>

            <div className={`rounded-[24px] border p-4 shadow-sm ${isDark ? 'border-slate-700/50 bg-slate-800/30' : 'border-slate-200 bg-white'}`}>
              <div className={`flex items-center gap-2 text-sm font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                <CalendarClock size={16} /> Publishing Options
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" onClick={() => handleSubmit('Draft')} className={`rounded-full border px-3 py-2 text-sm font-medium ${isDark ? 'border-slate-600/50 bg-slate-800/40 text-slate-300' : 'border-slate-200 bg-white text-slate-700'}`}>Save draft</button>
                <button type="button" onClick={() => handleSubmit('Published')} className="rounded-full bg-amber-500 px-3 py-2 text-sm font-semibold text-white">Publish now</button>
                <button type="button" onClick={() => handleSubmit('Scheduled')} className={`rounded-full border px-3 py-2 text-sm font-medium ${isDark ? 'border-slate-600/50 bg-slate-800/40 text-slate-300' : 'border-slate-200 bg-slate-50 text-slate-700'}`}>Schedule</button>
              </div>
            </div>
          </div>
        </div>

        <div className={`flex items-center justify-between border-t px-5 py-4 ${isDark ? 'border-slate-700/50 bg-slate-800/30' : 'border-slate-200 bg-slate-50/80'}`}>
          <div className={`text-sm ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>Keyboard shortcuts: Ctrl+N • Ctrl+S • Ctrl+K</div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={onClose} className={`rounded-full border px-3 py-2 text-sm font-medium ${isDark ? 'border-slate-600/50 bg-slate-800/40 text-slate-300' : 'border-slate-200 bg-white text-slate-700'}`}>Cancel</button>
            <button type="button" onClick={() => handleSubmit('Draft')} className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-3 py-2 text-sm font-semibold text-white">
              <Save size={16} /> {isSaving ? 'Saving…' : 'Save changes'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
