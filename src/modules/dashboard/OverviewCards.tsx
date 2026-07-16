import { FileText, ScanSearch, ShieldCheck, Users } from 'lucide-react'
import AnalyticsCard from '../../components/admin/AnalyticsCard'
import { useTheme } from '../../components/admin/ThemeContext'

const stats = [
  { title: 'Total Files', value: '2,184', trend: '+12.4% vs last month', icon: <FileText className="h-5 w-5" /> },
  { title: 'OCR Processed Files', value: '1,376', trend: '+8.1% throughput', icon: <ScanSearch className="h-5 w-5" /> },
  { title: 'Storage Used', value: '84.2 GB', trend: '+3.7% this week', icon: <ShieldCheck className="h-5 w-5" /> },
  { title: 'Department Members', value: '24', trend: '6 active today', icon: <Users className="h-5 w-5" /> },
]

export default function OverviewCards() {
  const { isDark } = useTheme()

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {stats.map((item) => (
        <AnalyticsCard key={item.title} {...item} isDark={isDark} />
      ))}
    </div>
  )
}
