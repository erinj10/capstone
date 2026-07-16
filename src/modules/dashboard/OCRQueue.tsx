import { ScanSearch } from 'lucide-react'
import DashboardCard from '../../components/admin/DashboardCard'
import { useTheme } from '../../components/admin/ThemeContext'

const items = [
  { name: 'Memo-041', status: 'Queued', priority: 'High' },
  { name: 'Policy-17', status: 'Reviewing', priority: 'Medium' },
  { name: 'Minutes-09', status: 'Complete', priority: 'Low' },
]

interface OCRQueueProps {
  isDark?: boolean
}

export default function OCRQueue({ isDark: propIsDark = false }: OCRQueueProps) {
  const { isDark: themeIsDark } = useTheme()
  const isDark = propIsDark || themeIsDark
  return (
    <DashboardCard title="OCR Queue" subtitle="Recent document processing" icon={<ScanSearch className="h-4 w-4" />} isDark={isDark}>
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.name} className={`flex items-center justify-between rounded-2xl border px-3 py-3 ${isDark ? 'border-slate-700 bg-slate-800/70' : 'border-slate-200 bg-slate-50/80'}`}>
            <div>
              <p className={`text-sm font-semibold ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>{item.name}</p>
              <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{item.status}</p>
            </div>
            <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-700">{item.priority}</span>
          </div>
        ))}
      </div>
    </DashboardCard>
  )
}
