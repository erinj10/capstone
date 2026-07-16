import { Download, FileText } from 'lucide-react'
import { userGuides } from './mockData'

export default function UserGuides() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">User guides</h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Download reference manuals for administrators and department teams.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {userGuides.map((guide) => (
          <article key={guide.id} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-950/80">
            <div className="flex items-start justify-between gap-3">
              <div className="rounded-2xl bg-yellow-100 p-3 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-300">
                <FileText className="h-5 w-5" />
              </div>
              <button type="button" className="rounded-full border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-900/70">
                <Download className="h-4 w-4" />
              </button>
            </div>
            <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">{guide.title}</h3>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
              <span>Version {guide.version}</span>
              <span>Updated {guide.updatedAt}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
