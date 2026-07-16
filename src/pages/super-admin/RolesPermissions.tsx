import { motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronRight, Download, KeyRound, RefreshCw } from 'lucide-react'
import Sidebar from '../../components/super-admin/Sidebar'
import Topbar from '../../components/super-admin/Topbar'
import FloatingActionButton from '../../components/roles/FloatingActionButton'
import PermissionToolbar from '../../components/roles/PermissionToolbar'
import SkeletonLoader from '../../components/roles/SkeletonLoader'
import RolesOverview from '../../modules/roles/RolesOverview'
import RoleDetails from '../../modules/roles/RoleDetails'

export interface PermissionDefinition {
  key: string
  label: string
  description: string
}

export interface AssignedUser {
  id: string
  name: string
  email: string
  department: string
  status: 'Active' | 'Pending' | 'Review'
  initials: string
}

export interface RoleRecord {
  id: string
  name: string
  description: string
  responsibilities: string[]
  accessLevel: 'Full' | 'Department' | 'Basic'
  status: 'Active' | 'Preview'
  userCount: number
  assignedDeans: number
  staffCount: number
  scope: string
  assignedUsers: AssignedUser[]
  history: Array<{ id: string; action: string; actor: string; timestamp: string }>
  permissions: Record<string, boolean>
  permissionCount: number
}

const initialRoles: RoleRecord[] = [
  {
    id: 'super-admin',
    name: 'Super Admin',
    description: 'Institutions-wide governance, security, and system oversight.',
    responsibilities: ['Manage all users', 'Manage departments', 'Configure integrations', 'Enable maintenance mode'],
    accessLevel: 'Full',
    status: 'Active',
    userCount: 1,
    assignedDeans: 0,
    staffCount: 0,
    scope: 'Institution-wide',
    assignedUsers: [
      { id: 'sa-1', name: 'Dr. Elena Santos', email: 'elena.santos@tip.edu.ph', department: 'Executive Office', status: 'Active', initials: 'ES' },
      { id: 'sa-2', name: 'Ariel Cruz', email: 'ariel.cruz@tip.edu.ph', department: 'IT Governance', status: 'Pending', initials: 'AC' },
    ],
    history: [
      { id: 'h1', action: 'Updated backup policy', actor: 'System Admin', timestamp: '2h ago' },
      { id: 'h2', action: 'Enabled audit retention', actor: 'Security Lead', timestamp: 'Yesterday' },
    ],
    permissions: {
      viewDashboard: true,
      uploadFiles: true,
      manageFiles: true,
      approveDocuments: true,
      ocrProcessing: true,
      aiMemoranda: true,
      manageUsers: true,
      manageDepartments: true,
      rolesPermissions: true,
      organizationSettings: true,
      backupRecovery: true,
    },
    permissionCount: 11,
  },
  {
    id: 'department-admin',
    name: 'Department Administrator',
    description: 'Departmental leadership for document approvals and team coordination.',
    responsibilities: ['Approve department documents', 'Manage department folders', 'Assign work to staff', 'Review OCR output'],
    accessLevel: 'Department',
    status: 'Active',
    userCount: 0,
    assignedDeans: 8,
    staffCount: 0,
    scope: 'Department-level',
    assignedUsers: [
      { id: 'da-1', name: 'Prof. Maria Tizon', email: 'maria.tizon@tip.edu.ph', department: 'Engineering', status: 'Active', initials: 'MT' },
      { id: 'da-2', name: 'Dr. Joseph Delos Reyes', email: 'joseph.reyes@tip.edu.ph', department: 'Architecture', status: 'Review', initials: 'JR' },
    ],
    history: [
      { id: 'h3', action: 'Enabled department approval flow', actor: 'Dean Office', timestamp: '4h ago' },
      { id: 'h4', action: 'Updated OCR queue priority', actor: 'Ops Team', timestamp: 'Yesterday' },
    ],
    permissions: {
      viewDashboard: true,
      uploadFiles: true,
      manageFiles: true,
      approveDocuments: true,
      ocrProcessing: true,
      aiMemoranda: true,
      manageUsers: false,
      manageDepartments: false,
      rolesPermissions: false,
      organizationSettings: false,
      backupRecovery: false,
    },
    permissionCount: 8,
  },
  {
    id: 'staff',
    name: 'Staff',
    description: 'Day-to-day document processing and collaboration support.',
    responsibilities: ['Upload documents', 'Organize files', 'Perform OCR scanning', 'Draft memoranda'],
    accessLevel: 'Basic',
    status: 'Active',
    userCount: 0,
    assignedDeans: 0,
    staffCount: 24,
    scope: 'Team-level',
    assignedUsers: [
      { id: 'st-1', name: 'Rina Villanueva', email: 'rina.villanueva@tip.edu.ph', department: 'Registrar', status: 'Active', initials: 'RV' },
      { id: 'st-2', name: 'Mark Dumlao', email: 'mark.dumlao@tip.edu.ph', department: 'Library', status: 'Active', initials: 'MD' },
    ],
    history: [
      { id: 'h5', action: 'Assigned shared folder access', actor: 'Dean Office', timestamp: 'Today' },
      { id: 'h6', action: 'Enabled AI memo drafting', actor: 'System Admin', timestamp: 'Today' },
    ],
    permissions: {
      viewDashboard: true,
      uploadFiles: true,
      manageFiles: true,
      approveDocuments: false,
      ocrProcessing: true,
      aiMemoranda: true,
      manageUsers: false,
      manageDepartments: false,
      rolesPermissions: false,
      organizationSettings: false,
      backupRecovery: false,
    },
    permissionCount: 7,
  },
]

export default function RolesPermissionsPage() {
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme-mode')
    return saved ? JSON.parse(saved) : false
  })
  const [roles] = useState<RoleRecord[]>(initialRoles)
  const [selectedRoleId, setSelectedRoleId] = useState(initialRoles[0].id)
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [statusMessage, setStatusMessage] = useState('')
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem('theme-mode', JSON.stringify(isDark))
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 650)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setSidebarOpen(false)
      }
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const selectedRole = roles.find((role) => role.id === selectedRoleId) ?? roles[0]

  const filteredRoles = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    if (!term) return roles

    return roles.filter((role) => {
      const haystack = [role.name, role.description, role.scope, role.responsibilities.join(' '), role.assignedUsers.map((user) => user.name).join(' ')]
      return haystack.join(' ').toLowerCase().includes(term)
    })
  }, [roles, searchTerm])

  const handleSelectRole = (roleId: string) => {
    setSelectedRoleId(roleId)
    setDrawerOpen(true)
  }

  const handleExport = () => {
    setStatusMessage('Permission export preview generated for the institutional role matrix.')
    window.setTimeout(() => setStatusMessage(''), 2200)
  }

  const handleRefresh = () => {
    setStatusMessage('Permissions overview refreshed with the latest mock snapshot.')
    window.setTimeout(() => setStatusMessage(''), 2200)
  }

  return (
    <div className={`${isDark ? 'dark' : ''}`}>
      <div className={`${isDark ? 'bg-[radial-gradient(circle_at_top_left,_rgba(250,204,21,0.12),_transparent_28%),linear-gradient(135deg,_#030712_0%,_#111827_100%)] text-slate-100' : 'bg-[radial-gradient(circle_at_top_left,_rgba(250,204,21,0.14),_transparent_28%),linear-gradient(135deg,_#ffffff_0%,_#f8fafc_100%)] text-slate-900'} min-h-screen`}>
        <div className="mx-auto flex min-h-screen w-full max-w-none flex-col lg:flex-row">
          <div className="hidden lg:block">
            <Sidebar collapsed={collapsed} onToggleCollapse={() => setCollapsed((value) => !value)} isDark={isDark} activePath="/super-admin/roles" onNavigate={(path) => navigate(path)} />
          </div>

          {sidebarOpen && (
            <div className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden" onClick={() => setSidebarOpen(false)}>
              <div className="h-full w-[82%] max-w-[320px]" onClick={(event) => event.stopPropagation()}>
                <Sidebar collapsed={false} onToggleCollapse={() => setSidebarOpen(false)} mobile isDark={isDark} activePath="/super-admin/roles" onNavigate={(path) => navigate(path)} />
              </div>
            </div>
          )}

          <div className="flex min-w-0 flex-1 flex-col">
            <Topbar onMenuClick={() => setSidebarOpen(true)} isDark={isDark} onToggleTheme={() => setIsDark((value: boolean) => !value)} />

            <main className="flex-1 overflow-y-auto p-3 sm:p-4 lg:p-6">
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="space-y-6">
                <section className="rounded-[32px] border border-slate-200/80 bg-white/70 p-5 shadow-[0_30px_90px_-30px_rgba(15,23,42,0.24)] backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/70 dark:shadow-[0_30px_90px_-30px_rgba(2,6,23,0.65)]">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-sm font-semibold text-amber-600 dark:text-amber-400">
                        <KeyRound size={16} /> Roles & Permissions
                      </div>
                      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">Roles & Permissions</h1>
                      <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                        <span>Dashboard</span><ChevronRight size={14} /> <span className="font-semibold text-slate-900 dark:text-slate-100">Roles & Permissions</span>
                      </p>
                      <p className="mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-400">Manage system roles and view the permissions assigned to each role.</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button type="button" onClick={handleRefresh} className="rounded-2xl border border-slate-200 bg-white/80 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-700">
                        <span className="flex items-center gap-2"><RefreshCw size={15} /> Refresh</span>
                      </button>
                      <button type="button" onClick={handleExport} className="rounded-2xl bg-slate-900 px-3 py-2 text-sm font-semibold text-white dark:bg-slate-100 dark:text-slate-900">
                        <span className="flex items-center gap-2"><Download size={15} /> Export Roles (UI Only)</span>
                      </button>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <div className="rounded-full border border-slate-200 bg-slate-50/80 px-3 py-1.5 text-sm font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300">Last Updated · Today at 09:45</div>
                    <div className="rounded-full border border-slate-200 bg-slate-50/80 px-3 py-1.5 text-sm font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300">3 Fixed Roles</div>
                    {statusMessage ? <div className="rounded-full bg-amber-100 px-3 py-1.5 text-sm font-medium text-amber-700 dark:bg-amber-400/15 dark:text-amber-300">{statusMessage}</div> : null}
                  </div>
                </section>

                <PermissionToolbar value={searchTerm} onChange={setSearchTerm} />

                <section className="rounded-[32px] border border-slate-200/80 bg-white/70 p-4 shadow-sm backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/70">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Role Cards</h2>
                      <p className="text-sm text-slate-500 dark:text-slate-400">Tap a role card to open its details drawer.</p>
                    </div>
                  </div>
                  <div>
                    {loading ? <SkeletonLoader /> : <RolesOverview roles={filteredRoles} selectedRoleId={selectedRoleId} onSelectRole={handleSelectRole} />}
                  </div>
                </section>

                <section className="rounded-[32px] border border-dashed border-slate-300 bg-white/70 p-6 text-center shadow-sm backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/70">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Role Details</h3>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Select a role card to review the role information, scope, and permissions in a dedicated drawer.</p>
                </section>

                <RoleDetails role={selectedRole} isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />
              </motion.div>
            </main>
          </div>
        </div>
        <FloatingActionButton onExport={handleExport} onRefresh={handleRefresh} />
      </div>
    </div>
  )
}
