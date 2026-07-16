import ReleaseTimeline from '../../components/help/ReleaseTimeline'
import { releaseNotes } from './mockData'

export default function ReleaseNotes() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Release notes</h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Review what shipped in each milestone and how the platform evolved over time.</p>
      </div>
      <ReleaseTimeline releases={releaseNotes} />
    </div>
  )
}
