import { motion } from 'framer-motion'
import type { DashboardStat } from '../../modules/calendar/mockData'

interface StatsCardProps {
  stat: DashboardStat
}

export default function StatsCard({ stat }: StatsCardProps) {
  return (
    <motion.article
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 220, damping: 18 }}
      className="rounded-[24px] border border-slate-200/80 bg-white/80 p-4 shadow-[0_20px_80px_-24px_rgba(17,24,39,0.2)] backdrop-blur-xl"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-600">{stat.title}</p>
          <p className="mt-2 text-3xl font-semibold text-slate-950">{stat.value}</p>
        </div>
        <div className={`rounded-2xl bg-gradient-to-br ${stat.accent} p-3 text-xl shadow-sm`}>
          {stat.icon}
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between text-sm text-slate-600">
        <span>{stat.delta}</span>
        <span className="font-semibold text-slate-900">{stat.progress}%</span>
      </div>
      <div className="mt-3 h-2 rounded-full bg-slate-200">
        <div className={`h-2 rounded-full bg-gradient-to-r ${stat.accent}`} style={{ width: `${stat.progress}%` }} />
      </div>
    </motion.article>
  )
}
