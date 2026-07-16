export default function SkeletonLoader() {
  return (
    <div className="space-y-3 rounded-[24px] border border-slate-800/70 bg-slate-900/70 p-4 shadow-[0_20px_70px_-35px_rgba(2,6,23,0.9)] backdrop-blur-xl">
      {Array.from({ length: 4 }).map((_, index) => (
        <div key={index} className="animate-pulse rounded-[20px] border border-slate-800 bg-slate-800/70 p-4">
          <div className="h-4 w-24 rounded-full bg-slate-700" />
          <div className="mt-3 h-4 w-full rounded-full bg-slate-700" />
          <div className="mt-2 h-4 w-5/6 rounded-full bg-slate-700" />
        </div>
      ))}
    </div>
  )
}
