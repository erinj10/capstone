import { Filter, Search, SlidersHorizontal, Sparkles, Table2, LayoutGrid } from 'lucide-react'

interface ToolbarProps {
  searchValue: string
  onSearchChange: (value: string) => void
  viewMode: 'cards' | 'table'
  onViewModeChange: (mode: 'cards' | 'table') => void
  selectedCount: number
  onBulkAction: (action: string) => void
  isDark?: boolean
}

export default function Toolbar({ searchValue, onSearchChange, viewMode, onViewModeChange, selectedCount, onBulkAction, isDark = false }: ToolbarProps) {
  return (
    <div className={`sticky top-0 z-20 rounded-[24px] border p-3 shadow-sm backdrop-blur-xl sm:p-4 ${isDark ? 'border-slate-700/50 bg-slate-900/40' : 'border-slate-200/80 bg-white/85'}`}>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className={`flex flex-1 items-center gap-2 rounded-2xl border px-3 py-2.5 ${isDark ? 'border-slate-600/50 bg-slate-800/50' : 'border-slate-200 bg-slate-50/80'}`}>
          <Search size={18} className={isDark ? 'text-slate-500' : 'text-slate-400'} />
          <input
            aria-label="Search announcements"
            value={searchValue}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search title, content, author, department, or tags"
            className={`w-full bg-transparent text-sm outline-none ${isDark ? 'text-slate-100 placeholder:text-slate-500' : 'text-slate-900'}`}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button type="button" className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-medium ${isDark ? 'border-slate-600/50 bg-slate-800/40 text-slate-300' : 'border-slate-200 bg-white text-slate-600'}`}>
            <Filter size={16} /> Filters
          </button>
          <button type="button" className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-medium ${isDark ? 'border-slate-600/50 bg-slate-800/40 text-slate-300' : 'border-slate-200 bg-white text-slate-600'}`}>
            <SlidersHorizontal size={16} /> Sort
          </button>
          <div className={`flex items-center rounded-full border p-1 ${isDark ? 'border-slate-600/50 bg-slate-800/40' : 'border-slate-200 bg-white'}`}>
            <button type="button" onClick={() => onViewModeChange('cards')} className={`rounded-full p-2 ${viewMode === 'cards' ? 'bg-amber-500 text-white' : isDark ? 'text-slate-500' : 'text-slate-500'}`} aria-label="Card view">
              <LayoutGrid size={16} />
            </button>
            <button type="button" onClick={() => onViewModeChange('table')} className={`rounded-full p-2 ${viewMode === 'table' ? 'bg-amber-500 text-white' : isDark ? 'text-slate-500' : 'text-slate-500'}`} aria-label="Table view">
              <Table2 size={16} />
            </button>
          </div>
          {selectedCount > 0 && (
            <div className={`flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-medium ${isDark ? 'border-amber-500/50 bg-amber-500/15 text-amber-300' : 'border-amber-200 bg-amber-50 text-amber-700'}`}>
              <Sparkles size={16} /> {selectedCount} selected
              <button type="button" onClick={() => onBulkAction('publish')} className={`ml-1 rounded-full px-2 py-1 text-xs ${isDark ? 'bg-slate-700/50' : 'bg-white'}`}>Publish</button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
