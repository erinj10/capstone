import { motion } from 'framer-motion'
import { Filter, LayoutGrid, List, Network, PlusCircle } from 'lucide-react'

interface WorkspaceToolbarProps {
  isLoading?: boolean
}

export default function WorkspaceToolbar({ isLoading = false }: WorkspaceToolbarProps) {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-wrap gap-2">
        {['Overview', 'Shared folders', 'Members', 'Comments'].map((item) => (
          <button
            key={item}
            type="button"
            className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:border-yellow-300 hover:bg-yellow-50"
          >
            {item}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-yellow-300 hover:bg-yellow-50">
          <Filter className="h-4 w-4" />
          Filters
        </button>
        <button type="button" className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-yellow-300 hover:bg-yellow-50">
          <LayoutGrid className="h-4 w-4" />
          Grid
        </button>
        <button type="button" className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-yellow-300 hover:bg-yellow-50">
          <List className="h-4 w-4" />
          List
        </button>
        <button type="button" className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-3 py-2 text-sm font-semibold text-white transition hover:bg-slate-800">
          <Network className="h-4 w-4" />
          {isLoading ? 'Preparing…' : 'Collaboration view'}
        </button>
        <button type="button" className="inline-flex items-center gap-2 rounded-2xl bg-yellow-400 px-3 py-2 text-sm font-semibold text-slate-950 transition hover:bg-yellow-300">
          <PlusCircle className="h-4 w-4" />
          Create item
        </button>
      </div>
    </motion.div>
  )
}
