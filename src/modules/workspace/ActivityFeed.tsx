import { motion } from 'framer-motion'
import { ArrowUpRight, BadgeCheck, FileText, FolderOpen, MessageSquareText, Users } from 'lucide-react'

const activities = [
  { title: 'Uploaded file', detail: 'Student clearance memo shared to Registrar', time: '12 min ago', icon: FileText },
  { title: 'Shared document', detail: 'Approval packet sent to Academic Affairs', time: '33 min ago', icon: FolderOpen },
  { title: 'Comment added', detail: 'Review note left for admissions records', time: '1 hr ago', icon: MessageSquareText },
  { title: 'Approval submitted', detail: 'Compliance sign-off completed', time: '2 hrs ago', icon: BadgeCheck },
  { title: 'Workspace created', detail: 'Department collaboration hub launched', time: 'Yesterday', icon: Users },
]

interface ActivityFeedProps {
  isLoading?: boolean
}

export default function ActivityFeed({ isLoading = false }: ActivityFeedProps) {
  return (
    <section className="rounded-[28px] border border-slate-200/80 bg-white/80 p-4 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Activity feed</h3>
          <p className="text-sm text-slate-600">Recent collaboration events and document activity.</p>
        </div>
        <button type="button" className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700">
          View all
        </button>
      </div>

      <div className="space-y-3">
        {isLoading ? (
          <div className="rounded-[20px] border border-slate-200 bg-slate-50/70 p-4 text-sm text-slate-500">
            Preparing activity stream…
          </div>
        ) : (
          activities.map((activity, index) => {
          const Icon = activity.icon
          return (
            <motion.div
              key={activity.title}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-start gap-3 rounded-[20px] border border-slate-200 bg-slate-50/70 p-3"
            >
              <div className="rounded-2xl bg-white p-2 shadow-sm">
                <Icon className="h-4 w-4 text-slate-700" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-slate-900">{activity.title}</p>
                <p className="text-sm text-slate-600">{activity.detail}</p>
              </div>
              <div className="flex items-center gap-1 text-xs font-medium text-slate-500">
                {activity.time}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </div>
            </motion.div>
          )
          })
        )}
      </div>
    </section>
  )
}
