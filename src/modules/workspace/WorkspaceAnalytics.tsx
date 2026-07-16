import { motion } from 'framer-motion'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const weeklyData = [
  { week: 'W1', shared: 18, activity: 24, comments: 12 },
  { week: 'W2', shared: 24, activity: 31, comments: 18 },
  { week: 'W3', shared: 29, activity: 38, comments: 23 },
  { week: 'W4', shared: 34, activity: 42, comments: 27 },
]

interface WorkspaceAnalyticsProps {
  isLoading?: boolean
}

export default function WorkspaceAnalytics({ isLoading = false }: WorkspaceAnalyticsProps) {
  return (
    <motion.section initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-[28px] border border-slate-200/80 bg-white/80 p-4 shadow-sm">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-slate-900">Workspace analytics</h3>
        <p className="text-sm text-slate-600">Mock collaboration trends and participation insights.</p>
      </div>

      <div className="h-64 rounded-[24px] border border-slate-200 bg-slate-50/80 p-3">
        {isLoading ? (
          <div className="flex h-full items-center justify-center text-sm text-slate-500">Preparing analytics view…</div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={weeklyData}>
            <defs>
              <linearGradient id="shared" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FACC15" stopOpacity={0.45} />
                <stop offset="100%" stopColor="#FACC15" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="activity" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#111827" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#111827" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
            <XAxis dataKey="week" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} />
            <Tooltip />
            <Area type="monotone" dataKey="shared" stroke="#FACC15" fill="url(#shared)" strokeWidth={3} />
            <Area type="monotone" dataKey="activity" stroke="#111827" fill="url(#activity)" strokeWidth={3} />
          </AreaChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {[
          ['Documents shared per week', '34 this week'],
          ['Comment activity', '+27%'],
          ['Department participation', '83%'],
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3 text-sm">
            <p className="text-slate-500">{label}</p>
            <p className="mt-1 font-semibold text-slate-900">{value}</p>
          </div>
        ))}
      </div>
    </motion.section>
  )
}
