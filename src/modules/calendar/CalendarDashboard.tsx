import { motion } from 'framer-motion'
import { dashboardStats } from './mockData'
import StatsCard from '../../components/calendar/StatsCard'

export default function CalendarDashboard() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="grid gap-4 md:grid-cols-2 xl:grid-cols-4"
    >
      {dashboardStats.map((stat) => (
        <StatsCard key={stat.title} stat={stat} />
      ))}
    </motion.section>
  )
}
