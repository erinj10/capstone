import { motion } from 'framer-motion'
import { Activity, Building2, HardDrive, Users2, ShieldCheck } from 'lucide-react'
import StatCard from '../../components/super-admin/StatCard'

const stats = [
  { title: 'Total Users', value: '24,180', detail: 'Across 18 departments', icon: <Users2 size={20} />, trend: '+8.4%', accent: 'amber' as const },
  { title: 'Active Users', value: '18,940', detail: '82% active in the last 30 days', icon: <Activity size={20} />, trend: '+5.1%', accent: 'emerald' as const },
  { title: 'Total Departments', value: '18', detail: '3 new departments this term', icon: <Building2 size={20} />, trend: '+2', accent: 'slate' as const },
  { title: 'Department Admins', value: '64', detail: 'Provisioned for governance', icon: <ShieldCheck size={20} />, trend: '+6', accent: 'rose' as const },
  { title: 'Institution Storage Used', value: '74%', detail: '2.8 TB of 3.8 TB reserved', icon: <HardDrive size={20} />, trend: '+12%', accent: 'amber' as const },
]

export default function Overview() {
  return (
    <div className="grid gap-4 xl:grid-cols-5 md:grid-cols-2">
      {stats.map((stat, index) => (
        <motion.div key={stat.title} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.04 }}>
          <StatCard {...stat} />
        </motion.div>
      ))}
    </div>
  )
}
