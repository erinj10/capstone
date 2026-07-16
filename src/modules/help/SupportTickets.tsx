import { useMemo, useState, type FormEvent } from 'react'
import { Send } from 'lucide-react'
import TicketTable from '../../components/help/TicketTable'
import SearchBar from '../../components/help/SearchBar'
import type { Ticket } from './mockData'
import { tickets } from './mockData'

export default function SupportTickets({ onViewTicket }: { onViewTicket: (id: string) => void }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [ticketList, setTicketList] = useState<Ticket[]>(tickets)
  const [ticketForm, setTicketForm] = useState({ subject: '', category: 'General', priority: 'Medium', description: '' })

  const filteredTickets = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()
    if (!query) return ticketList
    return ticketList.filter((ticket) => [ticket.subject, ticket.category, ticket.status, ticket.assignedTo].join(' ').toLowerCase().includes(query))
  }, [searchTerm, ticketList])

  const ticketCounts = useMemo(
    () => ({
      total: ticketList.length,
      open: ticketList.filter((ticket) => ticket.status === 'Open').length,
      inProgress: ticketList.filter((ticket) => ticket.status === 'In Progress').length,
      resolved: ticketList.filter((ticket) => ticket.status === 'Resolved').length,
    }),
    [ticketList],
  )

  const handleSubmitTicket = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!ticketForm.subject.trim() || !ticketForm.description.trim()) return

    const newTicket: Ticket = {
      id: `T-${ticketList.length + 1043}`,
      subject: ticketForm.subject,
      category: ticketForm.category,
      priority: ticketForm.priority as Ticket['priority'],
      status: 'Open',
      createdAt: 'Just now',
      updatedAt: 'Just now',
      assignedTo: 'Support Team',
    }

    setTicketList([newTicket, ...ticketList])
    setTicketForm({ subject: '', category: 'General', priority: 'Medium', description: '' })
    setShowSubmitModal(false)
  }

  const [showSubmitModal, setShowSubmitModal] = useState(false)

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Support tickets</h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Track updates, assign owners, and review the latest department requests.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <SearchBar value={searchTerm} onChange={setSearchTerm} placeholder="Search tickets or owners" />
          <button
            type="button"
            onClick={() => setShowSubmitModal(true)}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-slate-200"
          >
            <Send className="h-4 w-4" />
            Submit Ticket
          </button>
        </div>
      </div>

      <div className="space-y-6">
        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900/80">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">All support tickets</h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Showing {filteredTickets.length} of {ticketCounts.total} tickets across all categories.</p>
            </div>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
              <div className="rounded-3xl bg-slate-50 p-3 text-center dark:bg-slate-950/80">
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total</p>
                <p className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">{ticketCounts.total}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-3 text-center dark:bg-slate-950/80">
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Open</p>
                <p className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">{ticketCounts.open}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-3 text-center dark:bg-slate-950/80">
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">In progress</p>
                <p className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">{ticketCounts.inProgress}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-3 text-center dark:bg-slate-950/80">
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Resolved</p>
                <p className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">{ticketCounts.resolved}</p>
              </div>
            </div>
          </div>
          <div className="mt-6">
            <TicketTable tickets={filteredTickets} onView={onViewTicket} />
          </div>
        </div>
      </div>

      {showSubmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-3xl rounded-[32px] border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-950">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Submit a new ticket</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Tell us about the issue so our support team can respond quickly.</p>
              </div>
              <button type="button" onClick={() => setShowSubmitModal(false)} className="rounded-full border border-slate-200 bg-slate-50 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70">
                Close
              </button>
            </div>

            <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-900/80">
              <h4 className="text-lg font-semibold text-slate-900 dark:text-white">Need help?</h4>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Choose the category and priority that best matches your issue. Our support team reviews new tickets immediately.</p>
              <div className="mt-4 space-y-4 rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-950/90">
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">Example issue</p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">"Unable to process OCR uploads for the file batch."</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">Response time</p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">High priority tickets are addressed within 2 hours.</p>
                </div>
              </div>
            </div>
            <form onSubmit={handleSubmitTicket} className="mt-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">Subject</label>
                <input
                  value={ticketForm.subject}
                  onChange={(event) => setTicketForm((current) => ({ ...current, subject: event.target.value }))}
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  placeholder="Describe your problem"
                />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  Category
                  <select
                    value={ticketForm.category}
                    onChange={(event) => setTicketForm((current) => ({ ...current, category: event.target.value }))}
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  >
                    <option>General</option>
                    <option>File Management</option>
                    <option>OCR Center</option>
                    <option>Smart Search</option>
                    <option>Team Workspace</option>
                  </select>
                </label>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  Priority
                  <select
                    value={ticketForm.priority}
                    onChange={(event) => setTicketForm((current) => ({ ...current, priority: event.target.value }))}
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                    <option>Critical</option>
                  </select>
                </label>
              </div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                Details
                <textarea
                  value={ticketForm.description}
                  onChange={(event) => setTicketForm((current) => ({ ...current, description: event.target.value }))}
                  rows={5}
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  placeholder="Describe the problem in detail"
                />
              </label>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
                <button type="button" onClick={() => setShowSubmitModal(false)} className="inline-flex items-center justify-center rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-900/70">
                  Cancel
                </button>
                <button type="submit" className="inline-flex items-center justify-center rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
                  Submit ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
