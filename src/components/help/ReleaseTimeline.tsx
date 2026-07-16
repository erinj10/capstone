interface ReleaseTimelineProps {
  releases: Array<{
    version: string
    date: string
    features: string[]
    improvements: string[]
    bugFixes: string[]
  }>
}

export default function ReleaseTimeline({ releases }: ReleaseTimelineProps) {
  return (
    <div className="space-y-5">
      {releases.map((release) => (
        <div key={release.version} className="relative rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-950/80">
          <div className="absolute left-5 top-5 h-full w-px bg-slate-200 dark:bg-slate-700" />
          <div className="flex items-start gap-4">
            <div className="mt-1 h-3 w-3 rounded-full bg-yellow-400" />
            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Version {release.version}</h3>
                <span className="text-sm text-slate-500 dark:text-slate-400">{release.date}</span>
              </div>
              <div className="mt-4 grid gap-4 md:grid-cols-3">
                <div>
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Features Added</p>
                  <ul className="mt-2 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    {release.features.map((feature) => <li key={feature} className="rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-900">{feature}</li>)}
                  </ul>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Improvements</p>
                  <ul className="mt-2 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    {release.improvements.map((item) => <li key={item} className="rounded-full bg-yellow-50 px-3 py-1 text-slate-700 dark:bg-yellow-500/10 dark:text-slate-200">{item}</li>)}
                  </ul>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Bug Fixes</p>
                  <ul className="mt-2 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    {release.bugFixes.map((item) => <li key={item} className="rounded-full bg-emerald-50 px-3 py-1 text-slate-700 dark:bg-emerald-500/10 dark:text-slate-200">{item}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
