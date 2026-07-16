import { Filter, SlidersHorizontal } from 'lucide-react'
import type { TicketCategory, TicketPriority, TicketStatus } from '../../modules/tickets/mockData'

interface TicketFiltersProps {
  statusFilter: 'All' | TicketStatus
  setStatusFilter: (value: 'All' | TicketStatus) => void
  priorityFilter: 'All' | TicketPriority
  setPriorityFilter: (value: 'All' | TicketPriority) => void
  categoryFilter: 'All' | TicketCategory
  setCategoryFilter: (value: 'All' | TicketCategory) => void
  departmentFilter: string
  setDepartmentFilter: (value: string) => void
  sortOrder: string
  setSortOrder: (value: string) => void
}

const statusOptions: Array<'All' | TicketStatus> = ['All', 'Open', 'In Progress', 'Waiting for User', 'Escalated', 'Resolved', 'Closed']
const priorityOptions: Array<'All' | TicketPriority> = ['All', 'Low', 'Medium', 'High', 'Critical']
const categoryOptions: Array<'All' | TicketCategory> = ['All', 'Technical Issue', 'OCR Issue', 'Login & Account', 'File Management', 'Document Approval', 'Storage Concern', 'Permission Request', 'Bug Report', 'Feature Request', 'Security Concern', 'Other']
const departmentOptions = ['All', 'ICT Office', 'Registrar', 'Finance Office', 'Library Services', 'HR Office', 'Student Affairs']
const sortOptions = ['Newest', 'Oldest', 'Priority', 'Status']

export default function TicketFilters({ statusFilter, setStatusFilter, priorityFilter, setPriorityFilter, categoryFilter, setCategoryFilter, departmentFilter, setDepartmentFilter, sortOrder, setSortOrder }: TicketFiltersProps) {
  return (
    <section className="rounded-[24px] border border-slate-800/70 bg-slate-900/80 p-4 shadow-[0_20px_70px_-35px_rgba(2,6,23,0.9)] backdrop-blur-xl">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-100">
        <SlidersHorizontal className="h-4 w-4 text-amber-400" /> Filters and sort
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <label className="text-sm text-slate-400">
          <span className="mb-1 block">Status</span>
          <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value as 'All' | TicketStatus)} className="w-full rounded-2xl border border-slate-700 bg-slate-800/70 px-3 py-2 text-sm text-slate-200 outline-none focus:border-amber-400">
            {statusOptions.map((value) => <option key={value} value={value}>{value}</option>)}
          </select>
        </label>
        <label className="text-sm text-slate-400">
          <span className="mb-1 block">Priority</span>
          <select value={priorityFilter} onChange={(event) => setPriorityFilter(event.target.value as 'All' | TicketPriority)} className="w-full rounded-2xl border border-slate-700 bg-slate-800/70 px-3 py-2 text-sm text-slate-200 outline-none focus:border-amber-400">
            {priorityOptions.map((value) => <option key={value} value={value}>{value}</option>)}
          </select>
        </label>
        <label className="text-sm text-slate-400">
          <span className="mb-1 block">Category</span>
          <select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value as 'All' | TicketCategory)} className="w-full rounded-2xl border border-slate-700 bg-slate-800/70 px-3 py-2 text-sm text-slate-200 outline-none focus:border-amber-400">
            {categoryOptions.map((value) => <option key={value} value={value}>{value}</option>)}
          </select>
        </label>
        <label className="text-sm text-slate-400">
          <span className="mb-1 block">Department</span>
          <select value={departmentFilter} onChange={(event) => setDepartmentFilter(event.target.value)} className="w-full rounded-2xl border border-slate-700 bg-slate-800/70 px-3 py-2 text-sm text-slate-200 outline-none focus:border-amber-400">
            {departmentOptions.map((value) => <option key={value} value={value}>{value}</option>)}
          </select>
        </label>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-700 bg-slate-800/70 px-3 py-2">
        <div className="flex items-center gap-2 text-sm text-slate-400">
          <Filter className="h-4 w-4 text-amber-400" />
          <span>Sort by</span>
        </div>
        <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)} className="rounded-2xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-200 outline-none focus:border-amber-400">
          {sortOptions.map((value) => <option key={value} value={value}>{value}</option>)}
        </select>
      </div>
    </section>
  )
}
