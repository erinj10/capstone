import { motion } from 'framer-motion'
import { BellRing, FileText, Megaphone, TimerReset } from 'lucide-react'

interface DashboardCardProps {
  title: string
  value: number
  description: string
  accent: string
  icon: React.ElementType
}

function DashboardCard({ title, value, description, accent, icon: Icon, isDark = false }: DashboardCardProps & { isDark?: boolean }) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      className={`rounded-[24px] border p-5 shadow-[0_20px_60px_-30px_rgba(15,23,42,0.22)] backdrop-blur-xl ${isDark ? 'border-slate-700/50 bg-slate-800/30' : 'border-slate-200/80 bg-white/80'}`}
    >
      <div className="flex items-center justify-between">
        <div className={`rounded-2xl p-3 ${isDark ? accent.replace('bg-amber-100 text-amber-700', 'bg-amber-500/20 text-amber-400').replace('bg-emerald-100 text-emerald-700', 'bg-emerald-500/20 text-emerald-400').replace('bg-sky-100 text-sky-700', 'bg-sky-500/20 text-sky-400').replace('bg-violet-100 text-violet-700', 'bg-violet-500/20 text-violet-400') : accent}`}>
          <Icon size={18} />
        </div>
        <span className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] ${isDark ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300' : 'border-emerald-200 bg-emerald-50 text-emerald-700'}`}>
          Live
        </span>
      </div>
      <div className="mt-5">
        <p className={`text-sm font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{title}</p>
        <div className={`mt-2 text-3xl font-semibold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>{value}</div>
        <p className={`mt-2 text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{description}</p>
      </div>
    </motion.div>
  )
}

interface AnnouncementDashboardProps {
  stats: {
    total: number
    published: number
    scheduled: number
    drafts: number
  }
  isDark?: boolean
}

export default function AnnouncementDashboard({ stats, isDark = false }: AnnouncementDashboardProps) {
  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <DashboardCard title="Total Announcements" value={stats.total} description="Across all channels and audiences" accent="bg-amber-100 text-amber-700" icon={Megaphone} isDark={isDark} />
      <DashboardCard title="Published" value={stats.published} description="Currently visible to audiences" accent="bg-emerald-100 text-emerald-700" icon={BellRing} isDark={isDark} />
      <DashboardCard title="Scheduled" value={stats.scheduled} description="Queued for future publication" accent="bg-sky-100 text-sky-700" icon={TimerReset} isDark={isDark} />
      <DashboardCard title="Drafts" value={stats.drafts} description="Work in progress" accent="bg-violet-100 text-violet-700" icon={FileText} isDark={isDark} />
    </section>
  )
}
