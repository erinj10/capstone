import { AnimatePresence, motion } from 'framer-motion'
import { Clock3, Search, Sparkles, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import TicketCard from '../../components/tickets/TicketCard'
import TicketDrawer from '../../components/tickets/TicketDrawer'
import EmptyState from '../../components/tickets/EmptyState'
import FloatingActionButton from '../../components/tickets/FloatingActionButton'
import SkeletonLoader from '../../components/tickets/SkeletonLoader'
import TicketFilters from '../../components/tickets/TicketFilters'
import TicketTable from '../../components/tickets/TicketTable'
import TicketToolbar from '../../components/tickets/TicketToolbar'
import { mockTickets, type TicketRecord, type TicketStatus, type TicketPriority, type TicketCategory } from './mockData'
import TicketArchive from './TicketArchive'
import TicketSettings from './TicketSettings'

export default function TicketDashboard() {
  const [tickets, setTickets] = useState<TicketRecord[]>(mockTickets)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<'All' | TicketStatus>('All')
  const [priorityFilter, setPriorityFilter] = useState<'All' | TicketPriority>('All')
  const [categoryFilter, setCategoryFilter] = useState<'All' | TicketCategory>('All')
  const [departmentFilter, setDepartmentFilter] = useState('All')
  const [sortOrder, setSortOrder] = useState('Newest')
  const [selectedTicket, setSelectedTicket] = useState<TicketRecord | null>(mockTickets[0])
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [activeView, setActiveView] = useState<'queue' | 'archive' | 'settings'>('queue')
  const [isLoading, setIsLoading] = useState(true)
  const [showCommandPalette, setShowCommandPalette] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 900)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setShowCommandPalette((value) => !value)
      }

      if (event.key === 'Escape') {
        setShowCommandPalette(false)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 2200)
    return () => window.clearTimeout(timer)
  }, [toast])

  const visibleTickets = useMemo(() => {
    const filtered = tickets.filter((ticket) => {
      if (activeView === 'archive' && !ticket.archived) return false
      if (activeView === 'queue' && ticket.archived) return false

      const haystack = `${ticket.id} ${ticket.subject} ${ticket.submittedBy} ${ticket.department} ${ticket.category}`.toLowerCase()
      const matchesSearch = haystack.includes(searchTerm.toLowerCase())
      const matchesStatus = statusFilter === 'All' || ticket.status === statusFilter
      const matchesPriority = priorityFilter === 'All' || ticket.priority === priorityFilter
      const matchesCategory = categoryFilter === 'All' || ticket.category === categoryFilter
      const matchesDepartment = departmentFilter === 'All' || ticket.department === departmentFilter
      return matchesSearch && matchesStatus && matchesPriority && matchesCategory && matchesDepartment
    })

    return filtered.sort((left, right) => {
      if (sortOrder === 'Newest') {
        return right.dateSubmitted.localeCompare(left.dateSubmitted)
      }
      if (sortOrder === 'Oldest') {
        return left.dateSubmitted.localeCompare(right.dateSubmitted)
      }
      if (sortOrder === 'Priority') {
        const priorityOrder = { Critical: 4, High: 3, Medium: 2, Low: 1 }
        return priorityOrder[right.priority] - priorityOrder[left.priority]
      }
      return left.status.localeCompare(right.status)
    })
  }, [activeView, categoryFilter, departmentFilter, priorityFilter, searchTerm, sortOrder, statusFilter, tickets])

  const openTicket = (ticket: TicketRecord) => {
    setSelectedTicket(ticket)
    setDrawerOpen(true)
  }

  const updateTicketStatus = (ticketId: string, nextStatus: TicketStatus) => {
    setTickets((current) => current.map((ticket) => ticket.id === ticketId ? { ...ticket, status: nextStatus, lastUpdated: 'just now' } : ticket))
    setToast(`Status updated to ${nextStatus}`)
  }

  const updateTicketPriority = (ticketId: string, nextPriority: TicketPriority) => {
    setTickets((current) => current.map((ticket) => ticket.id === ticketId ? { ...ticket, priority: nextPriority, lastUpdated: 'just now' } : ticket))
    setToast(`Priority updated to ${nextPriority}`)
  }

  const toggleArchive = (ticketId: string) => {
    setTickets((current) => current.map((ticket) => ticket.id === ticketId ? { ...ticket, archived: !ticket.archived, lastUpdated: 'just now' } : ticket))
    setToast('Archive state updated')
  }

  const closeTicket = (ticketId: string) => {
    setTickets((current) => current.map((ticket) => ticket.id === ticketId ? { ...ticket, status: 'Closed', archived: false, lastUpdated: 'just now' } : ticket))
    setToast('Ticket closed')
  }

  const reopenTicket = (ticketId: string) => {
    setTickets((current) => current.map((ticket) => ticket.id === ticketId ? { ...ticket, status: 'Open', archived: false, lastUpdated: 'just now' } : ticket))
    setToast('Ticket reopened')
  }

  const addNote = (ticketId: string) => {
    setTickets((current) => current.map((ticket) => ticket.id === ticketId ? {
      ...ticket,
      notes: [...ticket.notes, { id: `note-${Date.now()}`, author: 'Rafael Cruz', date: 'now', content: 'Internal note added from the mock queue experience.' }],
      lastUpdated: 'just now',
    } : ticket))
    setToast('Internal note added')
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(250,204,21,0.15),_transparent_28%),linear-gradient(135deg,_#020617_0%,_#0f172a_100%)] text-slate-200">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="mx-auto max-w-7xl space-y-6 px-3 py-4 sm:px-4 lg:px-6 lg:py-6">
        <header className="overflow-hidden rounded-[32px] border border-slate-800/70 bg-slate-900/80 p-5 shadow-[0_24px_80px_-30px_rgba(2,6,23,0.9)] backdrop-blur-xl">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-amber-300">
                <Sparkles className="h-3.5 w-3.5" /> Super Admin Support Center
              </div>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-100 sm:text-4xl">Ticket Queue</h1>
              <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-400">
                <span>Dashboard</span>
                <span className="text-slate-600">→</span>
                <span className="font-medium text-slate-200">Ticket Queue</span>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
              <div className="rounded-2xl border border-slate-700 bg-slate-800/70 px-3 py-2">
                <span className="font-semibold text-slate-100">{tickets.filter((ticket) => !ticket.archived && ticket.status !== 'Closed' && ticket.status !== 'Resolved').length}</span> open tickets
              </div>
              <div className="rounded-2xl border border-slate-700 bg-slate-800/70 px-3 py-2">
                <Clock3 className="mr-2 inline h-4 w-4" />Last updated {new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
              </div>
            </div>
          </div>
        </header>

        <TicketToolbar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          activeView={activeView}
          setActiveView={setActiveView}
          onRefresh={() => {
            setIsLoading(true)
            window.setTimeout(() => setIsLoading(false), 700)
            setToast('Queue refreshed')
          }}
          onExport={() => setToast('Ticket list exported')}
          onOpenSettings={() => setActiveView('settings')}
          onOpenCommandPalette={() => setShowCommandPalette(true)}
        />

        <section className="space-y-4">
          <TicketFilters
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            priorityFilter={priorityFilter}
            setPriorityFilter={setPriorityFilter}
            categoryFilter={categoryFilter}
            setCategoryFilter={setCategoryFilter}
            departmentFilter={departmentFilter}
            setDepartmentFilter={setDepartmentFilter}
            sortOrder={sortOrder}
            setSortOrder={setSortOrder}
          />

          {isLoading ? (
            <SkeletonLoader />
          ) : visibleTickets.length === 0 ? (
            <EmptyState
              title={activeView === 'archive' ? 'No archived tickets yet' : searchTerm ? 'No search results' : 'No open tickets right now'}
              description={activeView === 'archive' ? 'Archived requests will appear here for future review.' : searchTerm ? 'Try a broader search or reset your filters.' : 'New support requests will appear here for your team to triage.'}
              actionLabel={searchTerm ? 'Clear filters' : activeView === 'archive' ? 'Return to queue' : 'Refresh queue'}
              onAction={() => {
                setSearchTerm('')
                setStatusFilter('All')
                setPriorityFilter('All')
                setCategoryFilter('All')
                setDepartmentFilter('All')
                setActiveView('queue')
              }}
            />
          ) : (
            <>
              <div className="hidden rounded-[24px] border border-slate-800/70 bg-slate-900/80 p-3 shadow-[0_20px_60px_-35px_rgba(2,6,23,0.9)] backdrop-blur-xl lg:block">
                <TicketTable tickets={visibleTickets} onView={openTicket} onStatusChange={updateTicketStatus} onPriorityChange={updateTicketPriority} onArchive={toggleArchive} onClose={closeTicket} onReopen={reopenTicket} />
              </div>
              <div className="space-y-3 lg:hidden">
                {visibleTickets.map((ticket) => (
                  <TicketCard key={ticket.id} ticket={ticket} onView={() => openTicket(ticket)} onStatusChange={updateTicketStatus} onPriorityChange={updateTicketPriority} onArchive={toggleArchive} onClose={closeTicket} onReopen={reopenTicket} />
                ))}
              </div>
            </>
          )}

          {activeView === 'archive' && (
            <div className="mt-2">
              <TicketArchive tickets={tickets.filter((ticket) => ticket.archived)} />
            </div>
          )}

          {activeView === 'settings' && (
            <div className="mt-2">
              <TicketSettings />
            </div>
          )}
        </section>

        <FloatingActionButton onClick={() => {
          const newTicket = tickets[0]
          setSelectedTicket(newTicket)
          setDrawerOpen(true)
          setToast('New ticket composer opened')
        }} />

        <AnimatePresence>
          {drawerOpen && selectedTicket && (
            <TicketDrawer ticket={selectedTicket} onClose={() => setDrawerOpen(false)} onStatusChange={updateTicketStatus} onPriorityChange={updateTicketPriority} onArchive={toggleArchive} onCloseTicket={closeTicket} onReopen={reopenTicket} onAddNote={addNote} />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showCommandPalette && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/40 px-4 py-16 backdrop-blur-sm">
              <motion.div initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 8, opacity: 0 }} className="w-full max-w-xl rounded-[28px] border border-slate-800 bg-slate-900/95 p-4 shadow-2xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-100">
                    <Search className="h-4 w-4 text-amber-400" /> Quick commands
                  </div>
                  <button type="button" onClick={() => setShowCommandPalette(false)} className="rounded-full p-2 text-slate-400 hover:bg-slate-800" aria-label="Close command palette">
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-3 flex items-center gap-2 rounded-2xl border border-slate-700 bg-slate-800/70 px-3 py-3">
                  <Search className="h-4 w-4 text-slate-400" />
                  <input autoFocus className="w-full bg-transparent text-sm text-slate-200 outline-none placeholder:text-slate-500" placeholder="Search tickets, statuses, priorities..." />
                </div>
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  {[
                    { label: 'Open queue', shortcut: 'Q' },
                    { label: 'Open archive', shortcut: 'A' },
                    { label: 'Focus filters', shortcut: 'F' },
                    { label: 'Export list', shortcut: 'E' },
                  ].map((item) => (
                    <button key={item.label} type="button" className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-950/80 px-3 py-3 text-sm text-slate-300 hover:border-amber-500/30 hover:bg-amber-500/10">
                      <span>{item.label}</span>
                      <span className="rounded-full bg-slate-800 px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">{item.shortcut}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {toast && (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="fixed bottom-5 right-5 z-[60] rounded-2xl border border-amber-200 bg-slate-950 px-4 py-3 text-sm font-medium text-white shadow-2xl">
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
