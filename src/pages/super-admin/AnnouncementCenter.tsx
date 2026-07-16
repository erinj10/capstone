import { motion } from 'framer-motion'
import { BellRing, FilePlus2, RefreshCcw, Download } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../../components/super-admin/Sidebar'
import Topbar from '../../components/super-admin/Topbar'
import FloatingActionButton from '../../components/super-admin/FloatingActionButton'
import AnnouncementDashboard from '../../modules/announcements/AnnouncementDashboard'
import AnnouncementList from '../../modules/announcements/AnnouncementList'
import AnnouncementEditor from '../../modules/announcements/AnnouncementEditor'
import AnnouncementPreview from '../../modules/announcements/AnnouncementPreview'
import DraftAnnouncements from '../../modules/announcements/DraftAnnouncements'
import ScheduledAnnouncements from '../../modules/announcements/ScheduledAnnouncements'
import ArchivedAnnouncements from '../../modules/announcements/ArchivedAnnouncements'
import AnnouncementTemplates from '../../modules/announcements/AnnouncementTemplates'
import Toolbar from '../../components/announcements/Toolbar'
import EmptyState from '../../components/announcements/EmptyState'
import SkeletonLoader from '../../components/announcements/SkeletonLoader'

export interface Announcement {
  id: string
  title: string
  subtitle?: string
  preview: string
  content: string
  type: string
  audience: string
  priority: 'Low' | 'Medium' | 'High' | 'Critical'
  tags: string[]
  attachments: number
  status: 'Draft' | 'Published' | 'Scheduled' | 'Archived'
  publishDate: string
  author: string
  department: string
  pinned: boolean
}

const initialAnnouncements: Announcement[] = [
  {
    id: 'ann-001',
    title: 'Academic Calendar Update for the Second Semester',
    subtitle: 'Key deadlines and milestone dates',
    preview: 'A revised academic calendar has been prepared for department heads and faculty to align their workflow for the upcoming semester.',
    content: 'The academic calendar is being updated with new submission deadlines, examination schedules, and faculty coordination checkpoints for the second semester.',
    type: 'Academic Announcement',
    audience: 'All Staff',
    priority: 'High',
    tags: ['Academic', 'Calendar'],
    attachments: 2,
    status: 'Published',
    publishDate: '2026-07-14',
    author: 'Dr. Marisol Cruz',
    department: 'Office of Academic Affairs',
    pinned: true,
  },
  {
    id: 'ann-002',
    title: 'System Maintenance Window This Weekend',
    subtitle: 'Planned service interruption for internal systems',
    preview: 'The platform will undergo scheduled maintenance to improve uptime and security for document lifecycle workflows.',
    content: 'The maintenance window will pause nonessential services at specific times while the team applies performance enhancements and security updates.',
    type: 'Maintenance Notice',
    audience: 'Everyone',
    priority: 'Medium',
    tags: ['Maintenance', 'Ops'],
    attachments: 0,
    status: 'Scheduled',
    publishDate: '2026-07-18',
    author: 'IT Operations',
    department: 'Information Technology',
    pinned: false,
  },
  {
    id: 'ann-003',
    title: 'Security Reminder: MFA Enrollment Required',
    subtitle: 'Protect institutional accounts with stronger verification',
    preview: 'All administrators are required to complete multi-factor authentication enrollment before the next audit cycle.',
    content: 'MFA is being rolled out to strengthen authentication layers and support compliance expectations for institutional administrators.',
    type: 'Security Alert',
    audience: 'All Department Admins',
    priority: 'Critical',
    tags: ['Security', 'MFA'],
    attachments: 1,
    status: 'Draft',
    publishDate: 'Draft',
    author: 'Security Office',
    department: 'Security & Compliance',
    pinned: false,
  },
  {
    id: 'ann-004',
    title: 'New OCR Batch Processing Capabilities',
    subtitle: 'Enhancing document intake and review steps',
    preview: 'The OCR system now supports richer processing, metadata extraction, and queue visibility for high-volume workloads.',
    content: 'The new processing layer is designed to improve throughput and provide better traceability during document intake workflows.',
    type: 'System Update',
    audience: 'Selected Departments',
    priority: 'Medium',
    tags: ['OCR', 'Portal'],
    attachments: 3,
    status: 'Archived',
    publishDate: '2026-06-28',
    author: 'Product Engineering',
    department: 'Innovation Lab',
    pinned: false,
  },
]

export default function AnnouncementCenterPage() {
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme-mode')
    return saved ? JSON.parse(saved) : false
  })
  const [activeTab, setActiveTab] = useState<'all' | 'drafts' | 'scheduled' | 'published' | 'archived' | 'templates'>('all')
  const [announcements, setAnnouncements] = useState<Announcement[]>(initialAnnouncements)
  const [searchValue, setSearchValue] = useState('')
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards')
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [editorOpen, setEditorOpen] = useState(false)
  const [previewAnnouncement, setPreviewAnnouncement] = useState<Announcement | null>(null)
  const [editingAnnouncement, setEditingAnnouncement] = useState<Announcement | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    localStorage.setItem('theme-mode', JSON.stringify(isDark))
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 400)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.key.toLowerCase() === 'n') {
        event.preventDefault()
        setEditorOpen(true)
      }
      if (event.ctrlKey && event.key.toLowerCase() === 's') {
        event.preventDefault()
        setEditorOpen(true)
      }
      if (event.ctrlKey && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchValue('')
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const dashboardStats = useMemo(() => ({
    total: announcements.length,
    published: announcements.filter((item) => item.status === 'Published').length,
    scheduled: announcements.filter((item) => item.status === 'Scheduled').length,
    drafts: announcements.filter((item) => item.status === 'Draft').length,
  }), []);

  const filteredAnnouncements = useMemo(() => {
    const query = searchValue.toLowerCase()
    return announcements.filter((entry) => {
      const matchesTab = activeTab === 'all' ||
        (activeTab === 'drafts' && entry.status === 'Draft') ||
        (activeTab === 'scheduled' && entry.status === 'Scheduled') ||
        (activeTab === 'published' && entry.status === 'Published') ||
        (activeTab === 'archived' && entry.status === 'Archived')

      const haystack = `${entry.title} ${entry.preview} ${entry.content} ${entry.author} ${entry.department} ${entry.tags.join(' ')}`.toLowerCase()
      const matchesQuery = haystack.includes(query)
      return matchesTab && matchesQuery
    })
  }, [activeTab, announcements, searchValue])

  const handleSelect = (id: string) => {
    setSelectedIds((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  }

  const handleSave = (payload: Partial<Announcement>) => {
    if (editingAnnouncement) {
      setAnnouncements((current) => current.map((item) => item.id === editingAnnouncement.id ? { ...item, ...payload, id: item.id } : item))
    } else {
      setAnnouncements((current) => [{ id: `ann-${Date.now()}`, ...payload, title: payload.title ?? 'Untitled Announcement', preview: payload.preview ?? 'New announcement draft ready for review.', content: payload.content ?? 'Content ready for review.', type: payload.type ?? 'News', audience: payload.audience ?? 'Everyone', priority: payload.priority ?? 'High', tags: payload.tags ?? ['General'], attachments: payload.attachments ?? 0, status: payload.status ?? 'Draft', publishDate: payload.publishDate ?? 'Draft', author: payload.author ?? 'Super Admin', department: payload.department ?? 'Office of the President', pinned: payload.pinned ?? false } as Announcement, ...current])
    }
    setEditorOpen(false)
    setEditingAnnouncement(null)
  }

  const openNewEditor = () => {
    setEditingAnnouncement(null)
    setEditorOpen(true)
  }

  const openEdit = (announcement: Announcement) => {
    setEditingAnnouncement(announcement)
    setEditorOpen(true)
  }

  const duplicate = (announcement: Announcement) => {
    const duplicateEntry: Announcement = {
      ...announcement,
      id: `ann-${Date.now()}`,
      title: `${announcement.title} (Copy)`,
      status: 'Draft',
      publishDate: 'Draft',
      pinned: false,
    }
    setAnnouncements((current) => [duplicateEntry, ...current])
  }

  const remove = (announcement: Announcement) => {
    setAnnouncements((current) => current.filter((item) => item.id !== announcement.id))
  }

  const pin = (announcement: Announcement) => {
    setAnnouncements((current) => current.map((item) => item.id === announcement.id ? { ...item, pinned: !item.pinned } : item))
  }



  const restore = (announcement: Announcement) => {
    setAnnouncements((current) => current.map((item) => item.id === announcement.id ? { ...item, status: 'Published' } : item))
  }

  const publishNow = (announcement: Announcement) => {
    setAnnouncements((current) => current.map((item) => item.id === announcement.id ? { ...item, status: 'Published', publishDate: 'Now' } : item))
  }

  const renderContent = (isDark: boolean) => {
    if (loading) {
      return <SkeletonLoader isDark={isDark} />
    }

    if (activeTab === 'drafts') {
      return <DraftAnnouncements drafts={filteredAnnouncements} onContinueEditing={openEdit} onDuplicate={duplicate} onDelete={remove} isDark={isDark} />
    }

    if (activeTab === 'scheduled') {
      return <ScheduledAnnouncements scheduled={filteredAnnouncements} onEdit={openEdit} onCancel={remove} onPublish={publishNow} isDark={isDark} />
    }

    if (activeTab === 'archived') {
      return <ArchivedAnnouncements archived={filteredAnnouncements} onRestore={restore} onDelete={remove} isDark={isDark} />
    }

    if (activeTab === 'templates') {
      return <AnnouncementTemplates isDark={isDark} />
    }

    if (!filteredAnnouncements.length) {
      return <EmptyState title="No announcements match your filters" description="Try a broader search or create a new announcement to get started." isDark={isDark} />
    }

    return <AnnouncementList announcements={filteredAnnouncements} viewMode={viewMode} selectedIds={selectedIds} onSelect={handleSelect} onPreview={setPreviewAnnouncement as never} onEdit={openEdit} onDuplicate={duplicate} onDelete={remove} onPin={pin} isDark={isDark} />
  }

  return (
    <div className={`${isDark ? 'dark' : ''}`}>
      <div className={`${isDark ? 'bg-[radial-gradient(circle_at_top_left,_rgba(250,204,21,0.12),_transparent_28%),linear-gradient(135deg,_#030712_0%,_#111827_100%)] text-slate-100' : 'bg-[radial-gradient(circle_at_top_left,_rgba(250,204,21,0.14),_transparent_28%),linear-gradient(135deg,_#ffffff_0%,_#f8fafc_100%)] text-slate-900'} min-h-screen`}>
        <div className="mx-auto flex min-h-screen w-full max-w-none flex-col lg:flex-row">
          <div className="hidden lg:block">
            <Sidebar collapsed={collapsed} onToggleCollapse={() => setCollapsed((value) => !value)} isDark={isDark} activePath="/super-admin/announcements" onNavigate={(path) => navigate(path)} />
          </div>

          {sidebarOpen && (
            <div className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden" onClick={() => setSidebarOpen(false)}>
              <div className="h-full w-[82%] max-w-[320px]" onClick={(event) => event.stopPropagation()}>
                <Sidebar collapsed={false} onToggleCollapse={() => setSidebarOpen(false)} mobile isDark={isDark} activePath="/super-admin/announcements" onNavigate={(path) => navigate(path)} />
              </div>
            </div>
          )}

          <div className="flex min-w-0 flex-1 flex-col">
            <Topbar onMenuClick={() => setSidebarOpen(true)} isDark={isDark} onToggleTheme={() => setIsDark((value: boolean) => !value)} />
            <main className="flex-1 overflow-y-auto p-3 sm:p-4 lg:p-6">
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="space-y-6">
                <section className={`overflow-hidden rounded-[32px] border p-5 shadow-[0_30px_90px_-30px_rgba(15,23,42,0.24)] backdrop-blur-xl ${isDark ? 'border-slate-700/50 bg-slate-900/40' : 'border-slate-200/80 bg-white/70'}`}>
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-amber-600">
                        <BellRing size={16} /> Announcement Center
                      </div>
                      <h1 className={`mt-2 text-3xl font-semibold tracking-tight sm:text-4xl ${isDark ? 'text-white' : 'text-slate-900'}`}>Super Admin Announcement Center</h1>
                      <p className={`mt-2 flex flex-wrap items-center gap-2 text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                        <span>Dashboard → Announcement Center</span>
                        <span className={`h-1 w-1 rounded-full ${isDark ? 'bg-slate-600' : 'bg-slate-300'}`} />
                        <span>Last updated 2 mins ago</span>
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button type="button" onClick={openNewEditor} className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-amber-200">
                        <FilePlus2 size={16} /> Create Announcement
                      </button>
                      <button type="button" className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium ${isDark ? 'border-slate-600/50 bg-slate-800/40 text-slate-300' : 'border-slate-200 bg-white text-slate-700'}`}>
                        <RefreshCcw size={16} /> Refresh
                      </button>
                      <button type="button" className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium ${isDark ? 'border-slate-600/50 bg-slate-800/40 text-slate-300' : 'border-slate-200 bg-white text-slate-700'}`}>
                        <Download size={16} /> Export List
                      </button>
                    </div>
                  </div>
                  <div className={`mt-6 flex flex-wrap items-center gap-3 rounded-[24px] border p-4 text-sm ${isDark ? 'border-slate-600/40 bg-slate-800/30 text-slate-400' : 'border-slate-200 bg-slate-50/80 text-slate-600'}`}>
                    <span className={`rounded-full border px-3 py-1.5 ${isDark ? 'border-slate-600/50 bg-slate-700/40' : 'border-slate-200 bg-white'}`}>{dashboardStats.total} total announcements</span>
                    <span className={`rounded-full border px-3 py-1.5 ${isDark ? 'border-slate-600/50 bg-slate-700/40' : 'border-slate-200 bg-white'}`}>{dashboardStats.published} published</span>
                    <span className={`rounded-full border px-3 py-1.5 ${isDark ? 'border-slate-600/50 bg-slate-700/40' : 'border-slate-200 bg-white'}`}>{dashboardStats.scheduled} scheduled</span>
                    <span className={`rounded-full border px-3 py-1.5 ${isDark ? 'border-slate-600/50 bg-slate-700/40' : 'border-slate-200 bg-white'}`}>{dashboardStats.drafts} drafts</span>
                  </div>
                </section>

                <AnnouncementDashboard stats={dashboardStats} isDark={isDark} />

                <section className={`rounded-[32px] border p-4 shadow-[0_25px_80px_-35px_rgba(15,23,42,0.25)] backdrop-blur-xl sm:p-5 ${isDark ? 'border-slate-700/50 bg-slate-900/40' : 'border-slate-200/80 bg-white/80'}`}>
                  <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                      <h2 className={`text-xl font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>Announcements Workspace</h2>
                      <p className={`mt-1 text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Mock-ready for future notifications, scheduled delivery, and audience-aware publishing.</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {(['all','drafts','scheduled','published','archived','templates'] as const).map((tab) => {
                        const labels: Record<typeof tab, string> = { all: 'All', drafts: 'Drafts', scheduled: 'Scheduled', published: 'Published', archived: 'Archived', templates: 'Templates' }
                        return (
                          <button key={tab} type="button" onClick={() => setActiveTab(tab)} className={`rounded-full px-3.5 py-2 text-sm font-medium transition ${activeTab === tab ? 'bg-amber-500 text-white shadow-sm' : isDark ? 'bg-slate-800/50 text-slate-300 hover:bg-slate-700/50' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                            {labels[tab]}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div className="mt-4">
                    <Toolbar searchValue={searchValue} onSearchChange={setSearchValue} viewMode={viewMode} onViewModeChange={setViewMode} selectedCount={selectedIds.length} onBulkAction={() => undefined} isDark={isDark} />
                  </div>

                  <div className="mt-5">{renderContent(isDark)}</div>
                </section>
              </motion.div>
            </main>
          </div>
        </div>
        <FloatingActionButton />
        {editorOpen && <AnnouncementEditor announcement={editingAnnouncement ?? undefined} onClose={() => { setEditorOpen(false); setEditingAnnouncement(null) }} onSave={handleSave} isDark={isDark} />}
        {previewAnnouncement && <AnnouncementPreview announcement={previewAnnouncement} onClose={() => setPreviewAnnouncement(null)} onEdit={() => { setEditingAnnouncement(previewAnnouncement); setEditorOpen(true); setPreviewAnnouncement(null) }} isDark={isDark} />}
      </div>
    </div>
  )
}
