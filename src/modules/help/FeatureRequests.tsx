import { useState } from 'react'
import { featureRequests } from './mockData'

export default function FeatureRequests() {
  const [form, setForm] = useState({ title: '', description: '', module: 'File Management', priority: 'High', benefit: '' })

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Feature requests</h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Share ideas that could improve the administration experience or departmental workflows.</p>
      </div>

      <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900/80">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="text-sm text-slate-700 dark:text-slate-200">
            <span className="mb-2 block font-semibold text-slate-900 dark:text-white">Feature title</span>
            <input value={form.title} onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-900 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" placeholder="e.g. Bulk approval reminders" />
          </label>
          <label className="text-sm text-slate-700 dark:text-slate-200">
            <span className="mb-2 block font-semibold text-slate-900 dark:text-white">Module</span>
            <select value={form.module} onChange={(event) => setForm((current) => ({ ...current, module: event.target.value }))} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-900 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100">
              {['File Management', 'OCR Center', 'Smart Search', 'Calendar', 'Workflow'].map((module) => <option key={module} value={module}>{module}</option>)}
            </select>
          </label>
        </div>
        <label className="mt-4 block text-sm text-slate-700">
          <span className="mb-2 block font-semibold">Description</span>
          <textarea value={form.description} onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))} className="min-h-24 w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none" placeholder="Describe the proposed direction." />
        </label>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <label className="text-sm text-slate-700 dark:text-slate-200">
            <span className="mb-2 block font-semibold text-slate-900 dark:text-white">Priority</span>
            <select value={form.priority} onChange={(event) => setForm((current) => ({ ...current, priority: event.target.value }))} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-900 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100">
              {['Low', 'Medium', 'High'].map((priority) => <option key={priority} value={priority}>{priority}</option>)}
            </select>
          </label>
          <label className="text-sm text-slate-700 dark:text-slate-200">
            <span className="mb-2 block font-semibold text-slate-900 dark:text-white">Expected benefit</span>
            <input value={form.benefit} onChange={(event) => setForm((current) => ({ ...current, benefit: event.target.value }))} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-900 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" placeholder="Example: reduce review delays" />
          </label>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white">Submit</button>
          <button type="button" className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600">Cancel</button>
        </div>
      </div>

      <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900/80">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Recent feature ideas</h3>
        <div className="mt-4 space-y-3">
          {featureRequests.map((item) => (
            <div key={item.id} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-950/70">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">{item.title}</p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{item.benefit}</p>
                </div>
                <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-yellow-700 dark:bg-yellow-200/10 dark:text-yellow-300">{item.priority}</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-3 text-sm text-slate-500 dark:text-slate-400">
                <span>{item.module}</span>
                <span>{item.submittedAt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
