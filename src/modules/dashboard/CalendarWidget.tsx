import { CalendarDays } from 'lucide-react'
import DashboardCard from '../../components/admin/DashboardCard'
import { useTheme } from '../../components/admin/ThemeContext'

const dates = [
  { day: 'Mon', date: '15', busy: false },
  { day: 'Tue', date: '16', busy: true },
  { day: 'Wed', date: '17', busy: false },
  { day: 'Thu', date: '18', busy: true },
  { day: 'Fri', date: '19', busy: false },
]

interface CalendarWidgetProps {
  isDark?: boolean
}

export default function CalendarWidget({ isDark: propIsDark = false }: CalendarWidgetProps) {
  const { isDark: themeIsDark } = useTheme()
  const isDark = propIsDark || themeIsDark
  return (
    <DashboardCard title="Upcoming Schedule" subtitle="Department calendar" icon={<CalendarDays className="h-4 w-4" />} isDark={isDark}>
      <div className="grid gap-2 sm:grid-cols-5">
        {dates.map((item) => (
          <div key={item.date} className={`rounded-2xl border p-3 text-center ${item.busy ? 'border-yellow-300 bg-yellow-50 text-yellow-700' : isDark ? 'border-slate-700 bg-slate-800 text-slate-200' : 'border-slate-200 bg-white text-slate-700'}`}>
            <p className="text-xs uppercase tracking-[0.2em]">{item.day}</p>
            <p className="mt-2 text-lg font-semibold">{item.date}</p>
          </div>
        ))}
      </div>
    </DashboardCard>
  )
}
