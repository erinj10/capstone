import { motion, AnimatePresence } from 'framer-motion'
import { useMemo, useState } from 'react'
import AdminLayout from '../../layouts/AdminLayout'
import CalendarView from '../../modules/calendar/CalendarView'
import ScheduleList from '../../modules/calendar/ScheduleList'
import CalendarSettings from '../../modules/calendar/CalendarSettings'
import FilterPanel from '../../components/calendar/FilterPanel'
import EventDrawer from '../../components/calendar/EventDrawer'
import FloatingActionButton from '../../components/calendar/FloatingActionButton'
import EventModal, { type CalendarEntryPayload, type ModalMode } from '../../components/calendar/EventModal'
import EmptyState from '../../components/calendar/EmptyState'
import { CalendarSearch, CalendarRange, ChevronDown, Plus, Settings, Sparkles } from 'lucide-react'
import type { View } from 'react-big-calendar'
import { calendarEvents, priorities, statuses, type CalendarEvent, type CalendarPriority, type CalendarStatus } from '../../modules/calendar/mockData'

export default function CalendarPage() {
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [isCreateMenuOpen, setIsCreateMenuOpen] = useState(false)
  const [modalMode, setModalMode] = useState<ModalMode>('event')
  const [eventsList, setEventsList] = useState(calendarEvents)
  const [creationMessage, setCreationMessage] = useState<string | null>(null)
  const [calendarSettings, setCalendarSettings] = useState({
    defaultView: 'Month',
    workingHours: '08:00 – 18:00',
    weekStart: 'Monday',
    timezone: 'Asia/Manila',
    notifications: '30 mins before',
    reminders: 'Daily summary',
  })
  const [currentView, setCurrentView] = useState<View>('month')
  const [currentDate, setCurrentDate] = useState(new Date(2026, 6, 15))
  const [searchTerm, setSearchTerm] = useState('')
  const [priorityFilter, setPriorityFilter] = useState('All priorities')
  const [statusFilter, setStatusFilter] = useState('All statuses')

  const filteredEvents = useMemo(() => {
    const term = searchTerm.toLowerCase()
    return eventsList.filter((event) => {
      const matchesTerm = !term || [event.title, event.description, event.department, event.assignedUser].some((value) => value.toLowerCase().includes(term))
      const matchesPriority = priorityFilter === 'All priorities' || event.priority === priorityFilter
      const matchesStatus = statusFilter === 'All statuses' || event.status === statusFilter
      return matchesTerm && matchesPriority && matchesStatus
    })
  }, [searchTerm, priorityFilter, statusFilter])

  const openEvent = (event: CalendarEvent) => {
    setSelectedEvent(event)
    setIsDrawerOpen(true)
  }

  const handleExportOverview = () => {
    const summary = [
      'T.I.Pro-File Calendar Overview',
      `Visible events: ${filteredEvents.length}`,
      `Default view: ${calendarSettings.defaultView}`,
      `Working hours: ${calendarSettings.workingHours}`,
      `Week start: ${calendarSettings.weekStart}`,
      `Timezone: ${calendarSettings.timezone}`,
      '',
      'Upcoming items:',
      ...filteredEvents.slice(0, 8).map((event) => `- ${event.title} • ${event.department} • ${event.priority}`),
    ].join('\n')

    const blob = new Blob([summary], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'calendar-overview.txt'
    link.click()
    URL.revokeObjectURL(url)
    setCreationMessage('Exported the current calendar overview as a text file.')
  }

  const handleCreateEntry = (payload: CalendarEntryPayload) => {
    if (payload.kind === 'event') {
      const start = new Date(`${payload.date}T${payload.time}`)
      const end = new Date(start.getTime() + 60 * 60 * 1000)
      const nextEvent: CalendarEvent = {
        id: `evt-${Date.now()}`,
        title: payload.title,
        description: payload.notes || 'Created from the admin calendar workflow.',
        start,
        end,
        category: 'Document Deadline',
        department: payload.department,
        priority: (payload.priority as CalendarPriority) || 'High',
        status: (payload.status as CalendarStatus) || 'Scheduled',
        assignedUser: 'You',
        participants: [],
        relatedDocuments: [],
        attachments: [],
        reminderMinutes: 30,
        location: payload.location || 'TBD',
      }
      setEventsList((current) => [nextEvent, ...current])
      setCreationMessage(`Created event “${payload.title}” and added it to your calendar.`)
    } else {
      setCreationMessage(`Saved reminder “${payload.title}” for ${payload.date} at ${payload.time}.`)
    }
  }

  const handleDeleteEvent = (eventId: string) => {
    setEventsList((current) => current.filter((event) => event.id !== eventId))
    setSelectedEvent(null)
    setIsDrawerOpen(false)
    setCreationMessage('Removed the selected event from the calendar.')
  }

  const handleDuplicateEvent = (event: CalendarEvent) => {
    const duplicate: CalendarEvent = {
      ...event,
      id: `evt-${Date.now()}`,
      title: `${event.title} (Copy)`,
      start: new Date(event.start.getTime() + 24 * 60 * 60 * 1000),
      end: new Date(event.end.getTime() + 24 * 60 * 60 * 1000),
    }
    setEventsList((current) => [duplicate, ...current])
    setSelectedEvent(null)
    setIsDrawerOpen(false)
    setCreationMessage(`Duplicated “${event.title}” and added a copy to the calendar.`)
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="rounded-[32px] border border-slate-200/80 bg-[linear-gradient(135deg,_#fffef6_0%,_#fff8e4_48%,_#fdf3d1_100%)] p-6 shadow-[0_22px_80px_-28px_rgba(17,24,39,0.28)]"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-white/80 px-3 py-1 text-sm font-medium text-amber-700">
                <Sparkles className="h-4 w-4" />
                Document lifecycle calendar
              </div>
              <h2 className="text-3xl font-semibold tracking-tight text-slate-900">Admin Calendar</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Coordinate memorandum releases, approval timelines, OCR batches, retention reviews, and reminders through a workflow-first hosted calendar experience.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={handleExportOverview} className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">
                Export overview
              </button>
              <div className="relative">
                <div className="flex items-center rounded-2xl bg-slate-900 shadow-lg shadow-slate-900/20">
                  <button
                    type="button"
                    onClick={() => setIsCreateMenuOpen((open) => !open)}
                    className="flex items-center gap-2 rounded-l-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
                  >
                    <Plus className="h-4 w-4" />
                    New
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsCreateMenuOpen((open) => !open)}
                    aria-label="Open create menu"
                    className="rounded-r-2xl border-l border-white/15 bg-slate-900 px-3 py-2 text-white"
                  >
                    <ChevronDown className="h-4 w-4" />
                  </button>
                </div>

                {isCreateMenuOpen && (
                  <div className="absolute right-0 z-20 mt-2 w-48 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
                    <button
                      type="button"
                      onClick={() => {
                        setIsCreateMenuOpen(false)
                        setModalMode('reminder')
                        setIsModalOpen(true)
                      }}
                      className="flex w-full items-center rounded-xl px-3 py-2 text-left text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                    >
                      Create Reminder
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsCreateMenuOpen(false)
                        setModalMode('event')
                        setIsModalOpen(true)
                      }}
                      className="flex w-full items-center rounded-xl px-3 py-2 text-left text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                    >
                      Create Events
                    </button>
                  </div>
                )}
              </div>
              <button type="button" onClick={() => setIsSettingsOpen(true)} aria-label="Open calendar settings" className="rounded-2xl border border-slate-200 bg-white/80 p-2.5 text-slate-700 shadow-sm transition hover:bg-slate-100">
                <Settings className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.header>

        {creationMessage ? (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
            {creationMessage}
          </div>
        ) : null}

        <section className="grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">
          <div className="space-y-6">
            <div className="rounded-[24px] border border-slate-200/80 bg-white/80 p-4 shadow-[0_20px_80px_-24px_rgba(17,24,39,0.2)] backdrop-blur-xl">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <CalendarSearch className="h-4 w-4 text-amber-500" />
                  Calendar search & filters
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <CalendarRange className="h-4 w-4" />
                  {filteredEvents.length} visible events
                </div>
              </div>
              <FilterPanel
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                priorityFilter={priorityFilter}
                onPriorityChange={setPriorityFilter}
                statusFilter={statusFilter}
                onStatusChange={setStatusFilter}
                priorities={priorities}
                statuses={statuses}
              />
            </div>

            {filteredEvents.length > 0 ? (
              <CalendarView
                events={filteredEvents}
                selectedEvent={selectedEvent}
                onSelectEvent={openEvent}
                onSelectSlot={() => setIsModalOpen(true)}
                currentView={currentView}
                onViewChange={setCurrentView}
                currentDate={currentDate}
                onNavigate={setCurrentDate}
              />
            ) : (
              <EmptyState
                icon={CalendarSearch}
                title="No events match the filters"
                message="Adjust your search or reset the filters to bring back your document schedule view."
                actionLabel="Reset filters"
                onAction={() => {
                  setSearchTerm('')
                  setPriorityFilter('All priorities')
                  setStatusFilter('All statuses')
                }}
              />
            )}
          </div>

          <div className="space-y-6">
            <ScheduleList />
          </div>
        </section>

        <AnimatePresence>
          {isDrawerOpen && selectedEvent && (
            <EventDrawer
              event={selectedEvent}
              open={isDrawerOpen}
              onClose={() => setIsDrawerOpen(false)}
              onDelete={handleDeleteEvent}
              onDuplicate={handleDuplicateEvent}
            />
          )}
        </AnimatePresence>

        <EventModal open={isModalOpen} mode={modalMode} onClose={() => setIsModalOpen(false)} onCreate={handleCreateEntry} />
        <CalendarSettings open={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} settings={calendarSettings} onSettingsChange={setCalendarSettings} />
        <FloatingActionButton onCreateEvent={() => setIsModalOpen(true)} />
      </div>
    </AdminLayout>
  )
}
