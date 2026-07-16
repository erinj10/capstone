interface AnnouncementTypeBadgeProps {
  type: string
}

const toneMap: Record<string, string> = {
  News: 'border-amber-200 bg-amber-50 text-amber-700',
  'Maintenance Notice': 'border-sky-200 bg-sky-50 text-sky-700',
  'Security Alert': 'border-rose-200 bg-rose-50 text-rose-700',
  'System Update': 'border-violet-200 bg-violet-50 text-violet-700',
  'Academic Announcement': 'border-emerald-200 bg-emerald-50 text-emerald-700',
  'Emergency Notice': 'border-red-200 bg-red-50 text-red-700',
}

export default function AnnouncementTypeBadge({ type }: AnnouncementTypeBadgeProps) {
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] ${toneMap[type] ?? 'border-slate-200 bg-slate-50 text-slate-700'}`}>
      {type}
    </span>
  )
}
