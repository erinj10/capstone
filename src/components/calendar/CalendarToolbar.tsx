import { type ToolbarProps } from 'react-big-calendar'
import { ArrowLeft, ArrowRight, CalendarDays, ChevronDown } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { CalendarEvent } from '../../modules/calendar/mockData'

interface CalendarToolbarProps extends ToolbarProps<CalendarEvent, object> {
  currentDate: Date
  onDateChange: (date: Date) => void
}

export default function CalendarToolbar(toolbarProps: CalendarToolbarProps) {
  const { date, onNavigate, currentDate, onDateChange } = toolbarProps
  const [isPickerOpen, setIsPickerOpen] = useState(false)
  const [selectedMonth, setSelectedMonth] = useState(currentDate.getMonth())
  const [selectedYear, setSelectedYear] = useState(currentDate.getFullYear())

  useEffect(() => {
    setSelectedMonth(currentDate.getMonth())
    setSelectedYear(currentDate.getFullYear())
  }, [currentDate])

  const applySelection = () => {
    onDateChange(new Date(selectedYear, selectedMonth, 1))
    setIsPickerOpen(false)
  }

  const jumpToToday = () => {
    onNavigate('TODAY')
    setIsPickerOpen(false)
  }

  return (
    <div className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white/80 p-3 shadow-sm">
      <div className="flex items-center gap-2">
        <button type="button" onClick={() => onNavigate('PREV')} className="rounded-full border border-slate-200 bg-white p-2 text-slate-700 transition hover:bg-slate-100" aria-label="Previous period">
          <ArrowLeft className="h-4 w-4" />
        </button>
        <button type="button" onClick={() => onNavigate('NEXT')} className="rounded-full border border-slate-200 bg-white p-2 text-slate-700 transition hover:bg-slate-100" aria-label="Next period">
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-1 items-center justify-center">
        <div className="flex items-center gap-2 font-semibold text-slate-900">
          <CalendarDays className="h-4 w-4 text-amber-500" />
          {date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
        </div>
      </div>

      <div className="relative">
        <button type="button" onClick={() => setIsPickerOpen((open) => !open)} className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">
          Today
          <ChevronDown className="h-4 w-4" />
        </button>

        {isPickerOpen && (
          <div className="absolute right-0 z-20 mt-2 w-72 rounded-[24px] border border-slate-200 bg-white p-4 shadow-[0_20px_60px_rgba(15,23,42,0.16)]">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-sm font-semibold text-slate-900">Jump to month</p>
                <p className="text-xs text-slate-500">Choose a month and year to jump instantly.</p>
              </div>
              <div className="rounded-full bg-amber-50 p-2 text-amber-600">
                <CalendarDays className="h-4 w-4" />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <label className="rounded-2xl border border-slate-200 bg-slate-50 p-2">
                <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">Month</span>
                <select value={selectedMonth} onChange={(event) => setSelectedMonth(Number(event.target.value))} className="w-full rounded-xl border border-slate-200 bg-white px-2 py-2 text-sm font-medium text-slate-700 outline-none">
                  {Array.from({ length: 12 }, (_, index) => (
                    <option key={index} value={index}>
                      {new Date(2024, index).toLocaleString('en-US', { month: 'long' })}
                    </option>
                  ))}
                </select>
              </label>

              <label className="rounded-2xl border border-slate-200 bg-slate-50 p-2">
                <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">Year</span>
                <select value={selectedYear} onChange={(event) => setSelectedYear(Number(event.target.value))} className="w-full rounded-xl border border-slate-200 bg-white px-2 py-2 text-sm font-medium text-slate-700 outline-none">
                  {Array.from({ length: 11 }, (_, index) => new Date().getFullYear() - 5 + index).map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-200 pt-3">
              <button type="button" onClick={jumpToToday} className="text-sm font-medium text-amber-700 transition hover:text-amber-800">
                Jump to today
              </button>
              <button type="button" onClick={applySelection} className="rounded-full bg-slate-900 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-slate-800">
                Go
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
