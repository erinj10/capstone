import { useState } from 'react'
import FeedbackDialog from '../../components/help/FeedbackDialog'

export default function Feedback() {
  const [open, setOpen] = useState(false)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Feedback</h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Share how the support workspace feels from day to day and highlight areas to improve.</p>
      </div>
      <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-950/80">
        <div className="rounded-[24px] border border-dashed border-slate-300 bg-slate-50/70 p-8 text-center dark:border-slate-700 dark:bg-slate-900/70">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Help shape the next release</h3>
          <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">Your qualitative feedback will be collected in a future integration layer, but the form experience is ready for testing now.</p>
          <button type="button" onClick={() => setOpen(true)} className="mt-5 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white">Open feedback form</button>
        </div>
      </div>
      <FeedbackDialog open={open} onClose={() => setOpen(false)} />
    </div>
  )
}
