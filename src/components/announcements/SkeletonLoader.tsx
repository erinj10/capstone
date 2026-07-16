interface SkeletonLoaderProps {
  isDark?: boolean
}

export default function SkeletonLoader({ isDark = false }: SkeletonLoaderProps) {
  return (
    <div className="space-y-4">
      {[0, 1, 2].map((item) => (
        <div key={item} className={`animate-pulse rounded-[24px] border p-5 ${isDark ? 'border-slate-700/50 bg-slate-800/30' : 'border-slate-200 bg-white'}`}>
          <div className={`h-4 w-32 rounded-full ${isDark ? 'bg-slate-700/50' : 'bg-slate-200'}`} />
          <div className={`mt-4 h-5 w-3/4 rounded-full ${isDark ? 'bg-slate-700/50' : 'bg-slate-200'}`} />
          <div className={`mt-3 h-4 w-full rounded-full ${isDark ? 'bg-slate-700/40' : 'bg-slate-100'}`} />
          <div className={`mt-2 h-4 w-2/3 rounded-full ${isDark ? 'bg-slate-700/40' : 'bg-slate-100'}`} />
        </div>
      ))}
    </div>
  )
}
