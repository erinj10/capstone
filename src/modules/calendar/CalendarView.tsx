import { Calendar, dateFnsLocalizer, type View } from 'react-big-calendar'
import { format, parse, startOfWeek, getDay } from 'date-fns'
import { enUS } from 'date-fns/locale'
import { motion } from 'framer-motion'
import 'react-big-calendar/lib/css/react-big-calendar.css'
import { useTheme } from '../../components/admin/ThemeContext'
import CalendarToolbar from '../../components/calendar/CalendarToolbar'
import type { CalendarEvent } from './mockData'

const locales = { 'en-US': enUS }

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: () => startOfWeek(new Date(), { weekStartsOn: 1 }),
  getDay,
  locales,
})

interface CalendarViewProps {
  events: CalendarEvent[]
  selectedEvent: CalendarEvent | null
  onSelectEvent: (event: CalendarEvent) => void
  onSelectSlot: () => void
  currentView: View
  onViewChange: (view: View) => void
  currentDate: Date
  onNavigate: (date: Date) => void
}

const eventColors: Record<string, string> = {
  'Document Deadline': 'bg-amber-500/90 text-white',
  'Approval Meeting': 'bg-emerald-500/90 text-white',
  'OCR Processing Schedule': 'bg-sky-500/90 text-white',
  'Archive Review': 'bg-violet-500/90 text-white',
  'Retention Expiration': 'bg-rose-500/90 text-white',
  'Department Announcement': 'bg-slate-700/90 text-white',
  'Team Meeting': 'bg-indigo-500/90 text-white',
  'Task Reminder': 'bg-orange-500/90 text-white',
  'Personal Reminder': 'bg-cyan-500/90 text-white',
  'Document Review': 'bg-purple-500/90 text-white',
}

export default function CalendarView({
  events,
  selectedEvent,
  onSelectEvent,
  onSelectSlot,
  currentView,
  onViewChange,
  currentDate,
  onNavigate,
}: CalendarViewProps) {
  const { isDark } = useTheme()
  const calendarThemeClass = isDark ? 'dark-calendar' : 'light-calendar'

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className={`overflow-hidden rounded-[28px] border p-4 shadow-[0_20px_80px_-24px_rgba(17,24,39,0.25)] backdrop-blur-xl ${isDark ? 'border-slate-700/80 bg-slate-900/95 text-slate-100' : 'border-slate-200/80 bg-white/80 text-slate-900'}`}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className={`text-lg font-semibold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>Calendar</h3>
          <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Review schedules, reminders, and upcoming deadlines in one place.</p>
        </div>
      </div>

      <div className={`rounded-[24px] border p-2 ${isDark ? 'border-slate-700/80 bg-slate-950/80' : 'border-slate-200/70 bg-[linear-gradient(135deg,_#fffdf6_0%,_#fff8e4_100%)]'}`}>
        <style>{`
          .${calendarThemeClass} .rbc-calendar {
            color: ${isDark ? '#f8fafc' : '#0f172a'};
            background: transparent;
          }
          .${calendarThemeClass} .rbc-toolbar {
            color: ${isDark ? '#f8fafc' : '#0f172a'};
            margin-bottom: 0.75rem;
          }
          .${calendarThemeClass} .rbc-toolbar button {
            color: ${isDark ? '#f8fafc' : '#334155'};
            background: ${isDark ? '#0f172a' : '#ffffff'};
            border: 1px solid ${isDark ? '#334155' : '#e2e8f0'};
          }
          .${calendarThemeClass} .rbc-toolbar button:hover,
          .${calendarThemeClass} .rbc-toolbar button:focus {
            background: ${isDark ? '#1e293b' : '#f8fafc'};
            color: ${isDark ? '#f8fafc' : '#0f172a'};
          }
          .${calendarThemeClass} .rbc-toolbar button.rbc-active {
            background: #f59e0b;
            color: #111827;
            border-color: #f59e0b;
          }
          .${calendarThemeClass} .rbc-header,
          .${calendarThemeClass} .rbc-date-cell,
          .${calendarThemeClass} .rbc-label,
          .${calendarThemeClass} .rbc-agenda-date-cell,
          .${calendarThemeClass} .rbc-agenda-time-cell,
          .${calendarThemeClass} .rbc-agenda-content {
            color: ${isDark ? '#f8fafc' : '#0f172a'};
          }
          .${calendarThemeClass} .rbc-header {
            border-bottom: 1px solid ${isDark ? '#334155' : '#e2e8f0'};
            padding: 0.5rem 0;
          }
          .${calendarThemeClass} .rbc-month-row,
          .${calendarThemeClass} .rbc-time-content,
          .${calendarThemeClass} .rbc-time-gutter,
          .${calendarThemeClass} .rbc-timeslot-group,
          .${calendarThemeClass} .rbc-day-bg {
            border-color: ${isDark ? '#334155' : '#e2e8f0'};
          }
          .${calendarThemeClass} .rbc-off-range-bg {
            background: ${isDark ? '#111827' : '#f8fafc'};
          }
          .${calendarThemeClass} .rbc-off-range {
            color: ${isDark ? '#64748b' : '#94a3b8'};
          }
          .${calendarThemeClass} .rbc-today {
            background: ${isDark ? 'rgba(245, 158, 11, 0.18)' : 'rgba(254, 240, 138, 0.4)'};
          }
          .${calendarThemeClass} .rbc-show-more {
            color: ${isDark ? '#fbbf24' : '#b45309'};
          }
          .${calendarThemeClass} .rbc-button-link {
            color: inherit;
          }
          .${calendarThemeClass} .rbc-time-view .rbc-row.rbc-time-header-cell {
            display: none;
          }
          .${calendarThemeClass} .rbc-time-view .rbc-time-gutter {
            display: none;
          }
          .${calendarThemeClass} .rbc-time-view .rbc-allday-cell {
            display: none;
          }
        `}</style>
        <div className={calendarThemeClass}>
        <Calendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          style={{ height: 620 }}
          view={currentView}
          date={currentDate}
          onView={onViewChange}
          onNavigate={onNavigate}
          onSelectEvent={onSelectEvent}
          onSelectSlot={onSelectSlot}
          selectable
          popup
          components={{ toolbar: (toolbarProps) => <CalendarToolbar {...toolbarProps} currentDate={currentDate} onDateChange={onNavigate} /> }}
          eventPropGetter={(event: CalendarEvent) => ({
            className: `${eventColors[event.category] ?? 'bg-slate-700/90 text-white'} rounded-xl px-2 py-1 text-[11px] shadow-sm`,
          })}
          formats={{
            dayFormat: 'EEE d',
            monthHeaderFormat: 'MMMM yyyy',
            dayRangeHeaderFormat: ({ start, end }: { start: Date; end: Date }) => `${format(start, 'MMM d')} – ${format(end, 'MMM d')}`,
            agendaHeaderFormat: ({ start, end }: { start: Date; end: Date }) => `${format(start, 'MMM d')} – ${format(end, 'MMM d')}`,
          }}
          messages={{
            next: 'Next',
            previous: 'Previous',
            today: 'Today',
            month: 'Month',
            week: 'Week',
            day: 'Day',
            agenda: 'Agenda',
            noEventsInRange: 'No events in this range',
          }}
        />
        </div>
      </div>

      {selectedEvent && (
        <div className={`mt-4 flex items-center gap-2 rounded-2xl border p-3 text-sm ${isDark ? 'border-slate-700 bg-slate-800/80 text-slate-300' : 'border-slate-200 bg-slate-50 text-slate-700'}`}>
          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">Selected</span>
          <span className={`font-semibold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>{selectedEvent.title}</span>
          <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>• {selectedEvent.department}</span>
        </div>
      )}
    </motion.section>
  )
}
