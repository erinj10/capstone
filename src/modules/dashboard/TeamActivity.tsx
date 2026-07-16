import { Activity } from 'lucide-react'
import DashboardCard from '../../components/admin/DashboardCard'
import { useTheme } from '../../components/admin/ThemeContext'

const activities = [
  { actor: 'A. Santos', action: 'Uploaded 3 new files', time: '10 min ago' },
  { actor: 'R. Dela Cruz', action: 'Restored 2 archived files', time: '32 min ago' },
  { actor: 'L. Ramos', action: 'Approved OCR review', time: '1 hr ago' },
]

interface TeamActivityProps {
  isDark?: boolean
}

export default function TeamActivity({ isDark: propIsDark = false }: TeamActivityProps) {
  const { isDark: themeIsDark } = useTheme()
  const isDark = propIsDark || themeIsDark
  return (
    <DashboardCard title="Team Activity" subtitle="Department collaboration" icon={<Activity className="h-4 w-4" />} isDark={isDark}>
      <div className="space-y-3">
        {activities.map((item) => (
          <div key={item.actor} className={`rounded-2xl border p-3 ${isDark ? 'border-slate-700 bg-slate-800/70' : 'border-slate-200 bg-slate-50/80'}`}>
            <div className="flex items-center justify-between gap-3">
              <p className={`text-sm font-semibold ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>{item.actor}</p>
              <span className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{item.time}</span>
            </div>
            <p className={`mt-1 text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{item.action}</p>
          </div>
        ))}
      </div>
    </DashboardCard>
  )
}
