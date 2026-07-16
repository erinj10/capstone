import { Search } from 'lucide-react'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  compact?: boolean
}

export default function SearchBar({ value, onChange, placeholder = 'Search help articles...', compact = false }: SearchBarProps) {
  return (
    <label className={`group flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/90 px-4 py-3 shadow-sm shadow-slate-200/60 backdrop-blur dark:border-slate-700 dark:bg-slate-950/90 dark:shadow-none ${compact ? 'w-full' : 'w-full max-w-xl'}`}>
      <Search className="h-4 w-4 text-slate-400 dark:text-slate-400" />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full border-none bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400 dark:text-slate-100 dark:placeholder:text-slate-500"
        placeholder={placeholder}
        aria-label="Search help center"
      />
    </label>
  )
}
