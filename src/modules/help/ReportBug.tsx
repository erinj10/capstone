import { useState } from 'react'

export default function ReportBug() {
  const [form, setForm] = useState({ title: '', module: 'OCR Center', description: '', steps: '', severity: 'High' })

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Report a bug</h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Submit a detailed issue report to help our support team diagnose and resolve problems quickly.</p>
      </div>
      <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-950/80">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="text-sm text-slate-700 dark:text-slate-200">
            <span className="mb-2 block font-semibold text-slate-900 dark:text-white">Bug title</span>
            <input value={form.title} onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-900 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" placeholder="e.g. OCR queue not resetting" />
          </label>
          <label className="text-sm text-slate-700 dark:text-slate-200">
            <span className="mb-2 block font-semibold text-slate-900 dark:text-white">Module</span>
            <select value={form.module} onChange={(event) => setForm((current) => ({ ...current, module: event.target.value }))} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-900 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100">
              {['OCR Center', 'File Management', 'Smart Search', 'Calendar', 'Team Workspace'].map((module) => <option key={module} value={module}>{module}</option>)}
            </select>
          </label>
        </div>
        <label className="mt-4 block text-sm text-slate-700">
          <span className="mb-2 block font-semibold">Description</span>
          <textarea value={form.description} onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))} className="min-h-28 w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none" placeholder="Summarize the issue clearly." />
        </label>
        <label className="mt-4 block text-sm text-slate-700">
          <span className="mb-2 block font-semibold">Steps to reproduce</span>
          <textarea value={form.steps} onChange={(event) => setForm((current) => ({ ...current, steps: event.target.value }))} className="min-h-24 w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none" placeholder="1. Open the module..." />
        </label>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <label className="text-sm text-slate-700">
            <span className="mb-2 block font-semibold">Severity</span>
            <select value={form.severity} onChange={(event) => setForm((current) => ({ ...current, severity: event.target.value }))} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none">
              {['Low', 'Medium', 'High', 'Critical'].map((severity) => <option key={severity} value={severity}>{severity}</option>)}
            </select>
          </label>
          <label className="text-sm text-slate-700">
            <span className="mb-2 block font-semibold">Screenshot upload</span>
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-3 py-5 text-center text-sm text-slate-500">Placeholder upload area</div>
          </label>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white">Submit</button>
          <button type="button" className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600">Cancel</button>
        </div>
      </div>
    </div>
  )
}
