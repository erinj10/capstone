import { useState } from 'react'

interface FeedbackDialogProps {
  open: boolean
  onClose: () => void
}

export default function FeedbackDialog({ open, onClose }: FeedbackDialogProps) {
  const [form, setForm] = useState({ rating: '5', ease: '4', performance: '4', design: '4', ocr: '4', suggestions: '' })

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 px-4 py-6 backdrop-blur-sm">
      <div className="w-full max-w-2xl rounded-[28px] border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-950/90">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Share your experience</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">Your feedback helps the admin experience stay polished and useful.</p>
          </div>
          <button type="button" onClick={onClose} className="rounded-full border border-slate-200 px-3 py-2 text-sm text-slate-600 dark:border-slate-700 dark:text-slate-300">Close</button>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {Object.entries({ Overall: 'rating', Ease: 'ease', Performance: 'performance', Design: 'design', 'OCR Experience': 'ocr' }).map(([label, key]) => (
            <label key={key} className="rounded-2xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-950/80 dark:text-slate-200">
              <span className="mb-2 block font-semibold">{label}</span>
              <select value={form[key as keyof typeof form] as string} onChange={(event) => setForm((current) => ({ ...current, [key]: event.target.value }))} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100">
                {[1, 2, 3, 4, 5].map((value) => <option key={value} value={value}>{value} / 5</option>)}
              </select>
            </label>
          ))}
        </div>
        <label className="mt-4 block text-sm text-slate-700 dark:text-slate-200">
          <span className="mb-2 block font-semibold">Suggestions</span>
          <textarea value={form.suggestions} onChange={(event) => setForm((current) => ({ ...current, suggestions: event.target.value }))} className="min-h-28 w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" placeholder="Share ideas, pain points, or requested improvements." />
        </label>
        <div className="mt-5 flex flex-wrap gap-3">
          <button type="button" className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white">Submit Feedback</button>
          <button type="button" onClick={onClose} className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-300">Cancel</button>
        </div>
      </div>
    </div>
  )
}
