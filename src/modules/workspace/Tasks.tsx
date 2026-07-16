import { motion } from 'framer-motion'
import { CalendarClock, CircleDashed, CircleCheckBig, AlertTriangle } from 'lucide-react'

const tasks = [
  { title: 'Finalize memo review', assignee: 'Jayson Rivera', due: 'Today', priority: 'High', status: 'In Progress', document: 'Annual memo draft' },
  { title: 'Assign approval chain', assignee: 'Leah Pascual', due: 'Tomorrow', priority: 'Medium', status: 'Pending', document: 'Compliance packet' },
  { title: 'Archive outdated drafts', assignee: 'Maricel Cruz', due: 'Jul 18', priority: 'Low', status: 'Completed', document: 'Retention archive' },
]

interface TasksProps {
  isLoading?: boolean
}

export default function Tasks({ isLoading = false }: TasksProps) {
  return (
    <section className="rounded-[28px] border border-slate-200/80 bg-white/80 p-4 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Team tasks</h3>
          <p className="text-sm text-slate-600">UI-ready task cards for future collaboration workflows.</p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
          <CalendarClock className="h-4 w-4" />
          3 active
        </div>
      </div>

      <div className="space-y-3">
        {isLoading ? (
          <div className="rounded-[20px] border border-slate-200 bg-slate-50/70 p-4 text-sm text-slate-500">
            Loading task queue…
          </div>
        ) : (
          tasks.map((task, index) => (
          <motion.article
            key={task.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.04 }}
            className="rounded-[24px] border border-slate-200 bg-slate-50/70 p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h4 className="font-semibold text-slate-900">{task.title}</h4>
                <p className="mt-1 text-sm text-slate-600">Assigned to {task.assignee}</p>
              </div>
              <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${task.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' : task.status === 'In Progress' ? 'bg-cyan-100 text-cyan-700' : 'bg-amber-100 text-amber-700'}`}>
                {task.status}
              </span>
            </div>

            <div className="mt-3 flex flex-wrap gap-2 text-sm text-slate-600">
              <span className="rounded-full bg-white px-2.5 py-1">Due {task.due}</span>
              <span className="rounded-full bg-white px-2.5 py-1">Priority {task.priority}</span>
              <span className="rounded-full bg-white px-2.5 py-1">{task.document}</span>
            </div>

            <div className="mt-4 flex items-center gap-2 text-sm font-medium text-slate-700">
              {task.status === 'Completed' ? <CircleCheckBig className="h-4 w-4 text-emerald-600" /> : task.status === 'In Progress' ? <CircleDashed className="h-4 w-4 text-cyan-600" /> : <AlertTriangle className="h-4 w-4 text-amber-600" />}
              Ready for queueing into a real task board
            </div>
          </motion.article>
          ))
        )}
      </div>
    </section>
  )
}
