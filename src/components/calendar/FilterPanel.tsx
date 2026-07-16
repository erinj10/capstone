import { Search } from 'lucide-react'

interface FilterPanelProps {
  searchTerm: string
  onSearchChange: (value: string) => void
  priorityFilter: string
  onPriorityChange: (value: string) => void
  statusFilter: string
  onStatusChange: (value: string) => void
  priorities: string[]
  statuses: string[]
}

export default function FilterPanel({
  searchTerm,
  onSearchChange,
  priorityFilter,
  onPriorityChange,
  statusFilter,
  onStatusChange,
  priorities,
  statuses,
}: FilterPanelProps) {
  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
      <label className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 shadow-sm">
        <Search className="h-4 w-4 text-amber-500" />
        <input
          aria-label="Search calendar"
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search by event, document, user"
          className="w-full border-none bg-transparent outline-none"
        />
      </label>
      <select aria-label="Filter by priority" value={priorityFilter} onChange={(event) => onPriorityChange(event.target.value)} className="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm outline-none">
        {priorities.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
      <select aria-label="Filter by status" value={statusFilter} onChange={(event) => onStatusChange(event.target.value)} className="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm outline-none">
        {statuses.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
    </div>
  )
}
