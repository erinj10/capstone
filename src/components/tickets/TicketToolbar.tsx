import { Download, RefreshCw, Search, Settings2, Sparkles } from 'lucide-react'

interface TicketToolbarProps {
  searchTerm: string
  setSearchTerm: (value: string) => void
  activeView: 'queue' | 'archive' | 'settings'
  setActiveView: (view: 'queue' | 'archive' | 'settings') => void
  onRefresh: () => void
  onExport: () => void
  onOpenSettings: () => void
  onOpenCommandPalette: () => void
}

export default function TicketToolbar({ searchTerm, setSearchTerm, activeView, setActiveView, onRefresh, onExport, onOpenSettings, onOpenCommandPalette }: TicketToolbarProps) {
  return (
    <section className="sticky top-2 z-20 rounded-[28px] border border-slate-800/70 bg-slate-900/80 p-3 shadow-[0_20px_70px_-35px_rgba(2,6,23,0.9)] backdrop-blur-xl">
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex flex-1 items-center gap-2 rounded-2xl border border-slate-700 bg-slate-800/70 px-3 py-3">
          <Search className="h-4 w-4 text-slate-400" />
          <input value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} className="w-full bg-transparent text-sm text-slate-200 outline-none placeholder:text-slate-400" placeholder="Search by ticket ID, subject, submitter, department..." aria-label="Search tickets" />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={onOpenCommandPalette} className="rounded-full border border-slate-700 bg-slate-800/70 px-3 py-2 text-sm font-medium text-slate-300 hover:bg-slate-700/70">
            <Sparkles className="mr-2 inline h-4 w-4 text-amber-400" />Ctrl + K
          </button>
          <button type="button" className={`rounded-full px-3 py-2 text-sm font-medium ${activeView === 'queue' ? 'bg-amber-500 text-slate-950' : 'border border-slate-700 bg-slate-800/70 text-slate-300 hover:bg-slate-700/70'}`} onClick={() => setActiveView('queue')}>Queue</button>
          <button type="button" className={`rounded-full px-3 py-2 text-sm font-medium ${activeView === 'archive' ? 'bg-amber-500 text-slate-950' : 'border border-slate-700 bg-slate-800/70 text-slate-300 hover:bg-slate-700/70'}`} onClick={() => setActiveView('archive')}>Archive</button>
          <button type="button" className={`rounded-full px-3 py-2 text-sm font-medium ${activeView === 'settings' ? 'bg-amber-500 text-slate-950' : 'border border-slate-700 bg-slate-800/70 text-slate-300 hover:bg-slate-700/70'}`} onClick={() => onOpenSettings()}>Settings</button>
          <button type="button" onClick={onRefresh} className="rounded-full border border-slate-700 bg-slate-800/70 p-2.5 text-slate-300 hover:bg-slate-700/70" aria-label="Refresh queue"><RefreshCw className="h-4 w-4" /></button>
          <button type="button" onClick={onExport} className="rounded-full border border-slate-700 bg-slate-800/70 p-2.5 text-slate-300 hover:bg-slate-700/70" aria-label="Export ticket list"><Download className="h-4 w-4" /></button>
          <button type="button" onClick={() => onOpenSettings()} className="rounded-full border border-slate-700 bg-slate-800/70 p-2.5 text-slate-300 hover:bg-slate-700/70" aria-label="Open settings"><Settings2 className="h-4 w-4" /></button>
        </div>
      </div>
    </section>
  )
}
