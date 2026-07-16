import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Sparkles, Building2, CalendarRange, PaintBucket, FileBadge, DatabaseZap, CheckCircle2 } from 'lucide-react'
import logo from '../../assets/logos/logo.png'
import heroImage from '../../assets/hero.png'
import Sidebar from '../../components/super-admin/Sidebar'
import Topbar from '../../components/super-admin/Topbar'
import FloatingActionButton from '../../components/super-admin/FloatingActionButton'
import OrganizationHeader from '../../components/organization/OrganizationHeader'
import SaveBar from '../../components/organization/SaveBar'
import InstitutionProfile from '../../modules/organization/InstitutionProfile'
import AcademicYear from '../../modules/organization/AcademicYear'
import Branding from '../../modules/organization/Branding'
import DocumentNumbering from '../../modules/organization/DocumentNumbering'
import FileRetentionPolicies from '../../modules/organization/FileRetentionPolicies'
import ConfirmationDialog from '../../components/organization/ConfirmationDialog'

export interface InstitutionProfileData {
  name: string
  acronym: string
  campus: string
  address: string
  email: string
  contactNumber: string
  website: string
  vision: string
  mission: string
  description: string
  logoUrl?: string
  bannerUrl?: string
  faviconUrl?: string
}

export interface AcademicYearData {
  currentYear: string
  semester: 'First Semester' | 'Second Semester' | 'Summer'
  status: 'Active' | 'Upcoming' | 'Closed'
  history: Array<{ year: string; semester: string; status: string }>
}

export interface BrandingData {
  primaryColor: string
  secondaryColor: string
  accentColor: string
  sidebarStyle: 'Compact' | 'Expanded' | 'Glassy'
  theme: 'Light Theme' | 'Dark Theme'
  roundedCorners: 'Soft' | 'Rounded' | 'Sharp'
  typography: 'Inter' | 'Geist' | 'Inter + Geist'
  logoUrl?: string
  loginBackgroundUrl?: string
  landingBannerUrl?: string
}

export interface DocumentNumberingData {
  prefix: string
  padding: number
  startingNumber: number
  yearFormat: 'YYYY' | 'YY'
}

export interface RetentionPolicyData {
  defaultRetentionPeriod: string
  archiveAfter: string
  deletionRule: 'Auto-delete after retention period' | 'Archive and review manually' | 'Keep indefinitely with legal hold'
  complianceMode: 'Standard' | 'Restricted' | 'Audit-first'
}

interface OrganizationState {
  institution: InstitutionProfileData
  academicYear: AcademicYearData
  branding: BrandingData
  documentNumbering: DocumentNumberingData
  retention: RetentionPolicyData
}

const tabs = [
  { id: 'profile', label: 'Institution Profile', icon: Building2 },
  { id: 'academic', label: 'Academic Year', icon: CalendarRange },
  { id: 'branding', label: 'Branding', icon: PaintBucket },
  { id: 'numbering', label: 'Document Numbering', icon: FileBadge },
  { id: 'retention', label: 'File Retention Policies', icon: DatabaseZap },
]

const initialState: OrganizationState = {
  institution: {
    name: 'Technological Institute of the Philippines - Quezon City',
    acronym: 'TIP-QC',
    campus: 'Quezon City Campus',
    address: '938 Aurora Boulevard, Cubao, Quezon City, Philippines',
    email: 'info@tipqc.edu.ph',
    contactNumber: '+63 2 8911 0964',
    website: 'https://tip.edu.ph',
    vision: 'To be a premier institution of higher learning recognized for excellence in science and technology.',
    mission: 'To provide quality education and innovative research for nation-building and global competitiveness.',
    description: 'A leading institution dedicated to the advancement of technology, research, and professional excellence.',
    logoUrl: logo,
    bannerUrl: heroImage,
    faviconUrl: logo,
  },
  academicYear: {
    currentYear: '2026–2027',
    semester: 'First Semester',
    status: 'Active',
    history: [
      { year: '2025–2026', semester: 'Second Semester', status: 'Closed' },
      { year: '2024–2025', semester: 'First Semester', status: 'Closed' },
    ],
  },
  branding: {
    primaryColor: '#FACC15',
    secondaryColor: '#111827',
    accentColor: '#6B7280',
    sidebarStyle: 'Glassy',
    theme: 'Light Theme',
    roundedCorners: 'Rounded',
    typography: 'Inter',
    logoUrl: logo,
    loginBackgroundUrl: heroImage,
    landingBannerUrl: heroImage,
  },
  documentNumbering: {
    prefix: 'TIP-QC-MEMO',
    padding: 4,
    startingNumber: 1024,
    yearFormat: 'YYYY',
  },
  retention: {
    defaultRetentionPeriod: '7 years',
    archiveAfter: '3 years',
    deletionRule: 'Archive and review manually',
    complianceMode: 'Standard',
  },
}

export default function OrganizationPage() {
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme-mode')
    return saved ? JSON.parse(saved) : false
  })
  const [activeTab, setActiveTab] = useState<'profile' | 'academic' | 'branding' | 'numbering' | 'retention'>('profile')
  const [state, setState] = useState<OrganizationState>(initialState)
  const [hasChanges, setHasChanges] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [search, setSearch] = useState('')
  const [savedNotice, setSavedNotice] = useState(false)

  useEffect(() => {
    localStorage.setItem('theme-mode', JSON.stringify(isDark))
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setSidebarOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    if (!savedNotice) return
    const timer = window.setTimeout(() => setSavedNotice(false), 1800)
    return () => window.clearTimeout(timer)
  }, [savedNotice])

  const filteredTabs = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return tabs
    return tabs.filter((tab) => tab.label.toLowerCase().includes(q) || ['institution', 'academic', 'branding', 'document', 'retention'].some((keyword) => q.includes(keyword)))
  }, [search])

  const updateState = (updates: Partial<OrganizationState>) => {
    setState((previous) => ({ ...previous, ...updates }))
    setHasChanges(true)
  }

  const handleSave = () => {
    setSavedNotice(true)
    setHasChanges(false)
  }

  const handleDiscard = () => {
    setState(initialState)
    setHasChanges(false)
    setShowConfirm(false)
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return <InstitutionProfile data={state.institution} onChange={(changes) => updateState({ institution: { ...state.institution, ...changes } })} isDark={isDark} />
      case 'academic':
        return <AcademicYear data={state.academicYear} onChange={(changes) => updateState({ academicYear: { ...state.academicYear, ...changes } })} isDark={isDark} />
      case 'branding':
        return <Branding data={state.branding} onChange={(changes) => updateState({ branding: { ...state.branding, ...changes } })} isDark={isDark} />
      case 'numbering':
        return <DocumentNumbering data={state.documentNumbering} onChange={(changes) => updateState({ documentNumbering: { ...state.documentNumbering, ...changes } })} isDark={isDark} />
      case 'retention':
        return <FileRetentionPolicies data={state.retention} onChange={(changes) => updateState({ retention: { ...state.retention, ...changes } })} isDark={isDark} />
      default:
        return null
    }
  }

  return (
    <div className={`${isDark ? 'dark' : ''}`}>
      <div className={`${isDark ? 'bg-[radial-gradient(circle_at_top_left,_rgba(250,204,21,0.12),_transparent_28%),linear-gradient(135deg,_#030712_0%,_#111827_100%)] text-slate-100' : 'bg-[radial-gradient(circle_at_top_left,_rgba(250,204,21,0.14),_transparent_28%),linear-gradient(135deg,_#ffffff_0%,_#f8fafc_100%)] text-slate-900'} min-h-screen`}>
        <div className="mx-auto flex min-h-screen w-full max-w-none flex-col lg:flex-row">
          <div className="hidden lg:block">
            <Sidebar collapsed={collapsed} onToggleCollapse={() => setCollapsed((value) => !value)} isDark={isDark} activePath="/super-admin/organization" onNavigate={(path) => navigate(path)} />
          </div>

          {sidebarOpen && (
            <div className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden" onClick={() => setSidebarOpen(false)}>
              <div className="h-full w-[82%] max-w-[320px]" onClick={(event) => event.stopPropagation()}>
                <Sidebar collapsed={false} onToggleCollapse={() => setSidebarOpen(false)} mobile isDark={isDark} activePath="/super-admin/organization" onNavigate={(path) => navigate(path)} />
              </div>
            </div>
          )}

          <div className="flex min-w-0 flex-1 flex-col">
            <Topbar onMenuClick={() => setSidebarOpen(true)} isDark={isDark} onToggleTheme={() => setIsDark((value: boolean) => !value)} />
            <main className="flex-1 overflow-y-auto p-3 sm:p-4 lg:p-6">
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="mx-auto flex max-w-7xl flex-col gap-6">
                <OrganizationHeader
                  title="Organization"
                  subtitle="Central settings hub for institution-wide governance, branding, document numbering, and retention configuration."
                  institutionName={state.institution.name}
                  lastUpdated="Today"
                  onBack={() => navigate('/super-admin')}
                  onSave={handleSave}
                  onReset={() => setShowConfirm(true)}
                  onRefresh={() => setSavedNotice(true)}
                  hasChanges={hasChanges}
                  isDark={isDark}
                >
                  <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex flex-1 items-center gap-2 rounded-[22px] border border-slate-200/80 bg-slate-50/80 px-3 py-2.5 shadow-sm dark:border-slate-700/70 dark:bg-slate-950/60">
                      <Search size={16} className="text-slate-400" />
                      <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search organization settings" className="w-full bg-transparent text-sm outline-none dark:text-white" aria-label="Search organization settings" />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {filteredTabs.map((tab) => {
                        const Icon = tab.icon
                        const active = tab.id === activeTab
                        return (
                          <button key={tab.id} type="button" onClick={() => setActiveTab(tab.id as typeof activeTab)} className={`flex items-center gap-2 rounded-2xl border px-3 py-2 text-sm font-semibold transition ${active ? 'border-amber-400 bg-amber-400/15 text-amber-700 dark:text-amber-300' : isDark ? 'border-slate-700 bg-slate-900/70 text-slate-300' : 'border-slate-200 bg-white/80 text-slate-700'}`}>
                            <Icon size={15} />
                            {tab.label}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </OrganizationHeader>

                <AnimatePresence mode="wait">
                  <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.24 }}>
                    {renderTabContent()}
                  </motion.div>
                </AnimatePresence>

                <div className="flex items-center justify-between rounded-[24px] border border-slate-200/80 bg-white/70 px-4 py-3 text-sm shadow-sm backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-900/70">
                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                    <CheckCircle2 size={16} className="text-emerald-500" />
                    <span>Prepared for backend integration with mock data placeholders and future-ready form states.</span>
                  </div>
                  <div className="hidden items-center gap-2 sm:flex">
                    <Sparkles size={15} className="text-amber-500" />
                    <span className="font-semibold text-slate-700 dark:text-slate-200">Enterprise settings experience</span>
                  </div>
                </div>
              </motion.div>
            </main>
          </div>
        </div>

        <SaveBar isVisible={hasChanges} hasChanges={hasChanges} onDiscard={() => setShowConfirm(true)} onSave={handleSave} isDark={isDark} />
        <ConfirmationDialog open={showConfirm} title="Discard unsaved changes?" description="This will reset the current organization settings to the last saved state." onCancel={() => setShowConfirm(false)} onConfirm={handleDiscard} isDark={isDark} />
        <AnimatePresence>
          {savedNotice ? (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} className="fixed right-4 top-4 z-40 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700 shadow-lg">
              Changes saved successfully.
            </motion.div>
          ) : null}
        </AnimatePresence>
        <FloatingActionButton />
      </div>
    </div>
  )
}
