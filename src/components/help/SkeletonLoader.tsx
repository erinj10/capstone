export default function SkeletonLoader() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((item) => (
        <div key={item} className="animate-pulse rounded-[24px] border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-700 dark:bg-slate-950/70">
          <div className="h-4 w-28 rounded-full bg-slate-200 dark:bg-slate-800" />
          <div className="mt-4 h-4 w-full rounded-full bg-slate-200 dark:bg-slate-800" />
          <div className="mt-3 h-4 w-3/4 rounded-full bg-slate-200 dark:bg-slate-800" />
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            <div className="h-20 rounded-2xl bg-slate-200 dark:bg-slate-800" />
            <div className="h-20 rounded-2xl bg-slate-200 dark:bg-slate-800" />
            <div className="h-20 rounded-2xl bg-slate-200 dark:bg-slate-800" />
          </div>
        </div>
      ))}
    </div>
  )
}
