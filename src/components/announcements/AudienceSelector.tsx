interface AudienceSelectorProps {
  value: string
  onChange: (value: string) => void
}

const options = ['Everyone', 'All Department Admins', 'All Staff', 'Selected Departments']

export default function AudienceSelector({ value, onChange }: AudienceSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => {
        const active = value === option
        return (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className={`rounded-full border px-3 py-1.5 text-sm font-medium transition ${active ? 'border-amber-500 bg-amber-500/10 text-amber-700' : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'}`}
          >
            {option}
          </button>
        )
      })}
    </div>
  )
}
