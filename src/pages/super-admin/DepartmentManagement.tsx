import { motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Building2, ChevronRight, Command, Download, Plus, RefreshCw, Search } from 'lucide-react'
import Sidebar from '../../components/super-admin/Sidebar'
import Topbar from '../../components/super-admin/Topbar'
import FloatingActionButton from '../../components/departments/FloatingActionButton'
import DepartmentOverview from '../../modules/departments/DepartmentOverview'
import Departments from '../../modules/departments/Departments'
import DepartmentAdministrators from '../../modules/departments/DepartmentAdministrators'
import DepartmentStaff from '../../modules/departments/DepartmentStaff'
import DepartmentSettings from '../../modules/departments/DepartmentSettings'
import CreateDepartmentDialog from '../../components/departments/CreateDepartmentDialog'
import type { Department, DepartmentAdmin, DepartmentStaff as DepartmentStaffType } from '../../types/department'

const tabs = [
  { id: 'departments', label: 'Departments' },
  { id: 'admins', label: 'Department Administrators (Deans)' },
  { id: 'staffs', label: 'Department Staff' },
] as const

type TabId = (typeof tabs)[number]['id']

const departmentsSeed: Department[] = [
  {
    id: 'dept-1',
    name: 'Computer Engineering',
    code: 'COE',
    office: 'Bldg. 3 • 2nd Floor',
    administrator: 'Dr. Maria Santos',
    administratorEmail: 'maria.santos@tip.edu.ph',
    administratorPhone: '+63 917 223 1134',
    administratorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80',
    staffCount: 42,
    files: 1842,
    storageUsed: '3.2 TB',
    status: 'Active',
    departmentType: 'Academic',
    createdAt: '2024-01-08',
    description: 'Focuses on systems engineering, embedded research, and applied computing labs.',
    storageQuota: '5 TB',
    retentionPolicy: '7 years',
    maxUploadSize: '2 GB',
    color: '#FACC15',
    workspace: 'ENG-CORE',
    folderCount: 18,
    teamMembers: 64,
    ocrJobs: 1148,
    archiveFiles: 226,
    sharedWorkspace: true,
  },
  {
    id: 'dept-2',
    name: 'Office of the Registrar',
    code: 'REG',
    office: 'Admin Annex',
    administrator: 'Atty. Rafael Cruz',
    administratorEmail: 'rafael.cruz@tip.edu.ph',
    administratorPhone: '+63 918 997 8123',
    administratorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
    staffCount: 19,
    files: 963,
    storageUsed: '1.5 TB',
    status: 'Active',
    departmentType: 'Administrative',
    createdAt: '2023-09-12',
    description: 'Handles records, enrolment documents, and student credential workflows.',
    storageQuota: '2 TB',
    retentionPolicy: '10 years',
    maxUploadSize: '1.5 GB',
    color: '#3B82F6',
    workspace: 'REG-OPS',
    folderCount: 12,
    teamMembers: 31,
    ocrJobs: 642,
    archiveFiles: 98,
    sharedWorkspace: true,
  },
  {
    id: 'dept-3',
    name: 'Research & Innovation Center',
    code: 'RIC',
    office: 'Innovation Tower',
    administrator: 'Prof. Liza Mercado',
    administratorEmail: 'liza.mercado@tip.edu.ph',
    administratorPhone: '+63 920 115 2214',
    administratorAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80',
    staffCount: 28,
    files: 2410,
    storageUsed: '4.7 TB',
    status: 'Maintenance',
    departmentType: 'Research',
    createdAt: '2022-11-22',
    description: 'Supports sponsored projects, innovation pipelines, and research document archives.',
    storageQuota: '6 TB',
    retentionPolicy: '15 years',
    maxUploadSize: '4 GB',
    color: '#14B8A6',
    workspace: 'R&D-LAB',
    folderCount: 21,
    teamMembers: 47,
    ocrJobs: 1824,
    archiveFiles: 144,
    sharedWorkspace: false,
  },
  {
    id: 'dept-4',
    name: 'Student Affairs Office',
    code: 'SAO',
    office: 'Student Center',
    administrator: 'Ms. Nicole Dela Cruz',
    administratorEmail: 'nicole.delacruz@tip.edu.ph',
    administratorPhone: '+63 905 774 9970',
    administratorAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80',
    staffCount: 16,
    files: 701,
    storageUsed: '920 GB',
    status: 'Archived',
    departmentType: 'Student Services',
    createdAt: '2021-04-19',
    description: 'Coordinates student records, athletics, and student support documentation.',
    storageQuota: '1.5 TB',
    retentionPolicy: '5 years',
    maxUploadSize: '750 MB',
    color: '#F59E0B',
    workspace: 'STUDENT-PORTAL',
    folderCount: 9,
    teamMembers: 22,
    ocrJobs: 430,
    archiveFiles: 71,
    sharedWorkspace: true,
  },
]

const adminsSeed: DepartmentAdmin[] = [
  { id: 'admin-1', name: 'Dr. Maria Santos', email: 'maria.santos@tip.edu.ph', department: 'Computer Engineering', phone: '+63 917 223 1134', role: 'Department Administrator', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80', status: 'Active', lastLogin: '3 min ago' },
  { id: 'admin-2', name: 'Atty. Rafael Cruz', email: 'rafael.cruz@tip.edu.ph', department: 'Office of the Registrar', phone: '+63 918 997 8123', role: 'Department Administrator', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80', status: 'Active', lastLogin: '17 min ago' },
  { id: 'admin-3', name: 'Prof. Liza Mercado', email: 'liza.mercado@tip.edu.ph', department: 'Research & Innovation Center', phone: '+63 920 115 2214', role: 'Department Administrator', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80', status: 'Pending', lastLogin: '1 day ago' },
]

const staffSeed: DepartmentStaffType[] = [
  { id: 'staff-1', name: 'Janelle Santiago', position: 'Administrative Assistant', department: 'Computer Engineering', reportsTo: 'Dr. Maria Santos', email: 'janelle.santiago@tip.edu.ph', phone: '+63 917 234 5656', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&q=80', status: 'Active' },
  { id: 'staff-2', name: 'Rico Estrella', position: 'Office Staff', department: 'Office of the Registrar', reportsTo: 'Atty. Rafael Cruz', email: 'rico.estrella@tip.edu.ph', phone: '+63 919 222 1188', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&q=80', status: 'Active' },
  { id: 'staff-3', name: 'Ysa Dizon', position: 'Records Staff', department: 'Research & Innovation Center', reportsTo: 'Prof. Liza Mercado', email: 'ysa.dizon@tip.edu.ph', phone: '+63 912 552 1100', avatar: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=120&q=80', status: 'Pending' },
]

export default function DepartmentManagementPage() {
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const [activeTab, setActiveTab] = useState<TabId>('departments')
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [officeFilter, setOfficeFilter] = useState('all')
  const [deanFilter, setDeanFilter] = useState('all')
  const [createdFilter, setCreatedFilter] = useState('all')
  const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null)
  const [selectedRows, setSelectedRows] = useState<string[]>([])
  const [commandOpen, setCommandOpen] = useState(false)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [departmentsData, setDepartmentsData] = useState<Department[]>(departmentsSeed)
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme-mode')
    return saved ? JSON.parse(saved) : false
  })

  useEffect(() => {
    localStorage.setItem('theme-mode', JSON.stringify(isDark))
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setCommandOpen(true)
      }
      if (event.key === 'Escape') {
        setCommandOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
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

  const filteredDepartments = useMemo(() => departmentsData.filter((department) => {
    const query = searchTerm.toLowerCase()
    const matchesSearch = !query || [department.name, department.code, department.administrator, department.office, department.status].join(' ').toLowerCase().includes(query)
    const matchesStatus = statusFilter === 'all' || department.status === statusFilter
    const matchesType = typeFilter === 'all' || department.departmentType === typeFilter
    const matchesOffice = officeFilter === 'all' || department.office.toLowerCase().includes(officeFilter.toLowerCase())
    const matchesDean = deanFilter === 'all' || department.administrator.toLowerCase().includes(deanFilter.toLowerCase())
    const matchesCreated = createdFilter === 'all' || (createdFilter === 'recent' ? department.createdAt >= '2023-12-01' : department.createdAt < '2023-12-01')
    return matchesSearch && matchesStatus && matchesType && matchesOffice && matchesDean && matchesCreated
  }), [searchTerm, statusFilter, typeFilter, officeFilter, deanFilter, createdFilter, departmentsData])

  const handleSelectDepartment = (department: Department) => {
    setSelectedDepartment(department)
  }

  const handleCloseDepartmentDetails = () => {
    setSelectedDepartment(null)
  }

  const toggleRowSelection = (id: string) => {
    setSelectedRows((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  }

  const handleCreateDepartment = (department: Omit<Department, 'id' | 'files' | 'storageUsed' | 'workspace' | 'folderCount' | 'teamMembers' | 'ocrJobs' | 'archiveFiles' | 'sharedWorkspace'>) => {
    const nextDepartment: Department = {
      ...department,
      id: `dept-${departmentsData.length + 1}`,
      files: 0,
      storageUsed: '0 GB',
      workspace: `${department.code.toUpperCase()}-WS`,
      folderCount: 0,
      teamMembers: 1,
      ocrJobs: 0,
      archiveFiles: 0,
      sharedWorkspace: true,
    }
    setDepartmentsData((current) => [nextDepartment, ...current])
    setIsCreateDialogOpen(false)
  }

  return (
    <div className={`${isDark ? 'dark' : ''}`}>
      <div className={`${isDark ? 'bg-[radial-gradient(circle_at_top_left,_rgba(250,204,21,0.12),_transparent_28%),linear-gradient(135deg,_#030712_0%,_#111827_100%)] text-slate-100' : 'bg-[radial-gradient(circle_at_top_left,_rgba(250,204,21,0.14),_transparent_28%),linear-gradient(135deg,_#ffffff_0%,_#f8fafc_100%)] text-slate-900'} min-h-screen`}>
        <div className="mx-auto flex min-h-screen w-full max-w-none flex-col lg:flex-row">
          <div className="hidden lg:block">
            <Sidebar collapsed={collapsed} onToggleCollapse={() => setCollapsed((value) => !value)} isDark={isDark} activePath="/super-admin/departments" onNavigate={(path) => navigate(path)} />
          </div>

          {sidebarOpen && (
            <div className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden" onClick={() => setSidebarOpen(false)}>
              <div className="h-full w-[82%] max-w-[320px]" onClick={(event) => event.stopPropagation()}>
                <Sidebar collapsed={false} onToggleCollapse={() => setSidebarOpen(false)} mobile isDark={isDark} activePath="/super-admin/departments" onNavigate={(path) => navigate(path)} />
              </div>
            </div>
          )}

          <div className="flex min-w-0 flex-1 flex-col">
            <Topbar onMenuClick={() => setSidebarOpen(true)} isDark={isDark} onToggleTheme={() => setIsDark((value: boolean) => !value)} />

            <main className="flex-1 overflow-y-auto p-3 sm:p-4 lg:p-6">
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="space-y-6">
                <section className="rounded-[32px] border border-slate-200/80 bg-white/70 p-5 shadow-[0_30px_90px_-30px_rgba(15,23,42,0.24)] backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/70">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-sm font-semibold text-amber-700 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-300">
                        <Building2 size={16} /> Department Management
                      </div>
                      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">Super Admin Department Control Center</h1>
                      <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                        <span>Dashboard</span><ChevronRight size={14} /> <span className="font-semibold text-slate-900 dark:text-slate-100">Department Management</span>
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button type="button" onClick={() => setIsCreateDialogOpen(true)} className="rounded-2xl border border-slate-200 bg-white/80 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-700">
                        <span className="inline-flex items-center gap-2"><Plus size={16} /> Create Department</span>
                      </button>
                      <button type="button" className="rounded-2xl border border-slate-200 bg-white/80 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-700">
                        <span className="inline-flex items-center gap-2"><Download size={16} /> Export Departments</span>
                      </button>
                      <button type="button" className="rounded-2xl bg-slate-900 px-3 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900">
                        <span className="inline-flex items-center gap-2"><RefreshCw size={16} /> Refresh</span>
                      </button>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-4 lg:grid-cols-4">
                    <div className="rounded-[24px] border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-700 dark:bg-slate-800/70">
                      <div className="text-sm text-slate-500 dark:text-slate-400">Total Departments</div>
                      <div className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">{departmentsData.length}</div>
                    </div>
                    <div className="rounded-[24px] border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-700 dark:bg-slate-800/70">
                      <div className="text-sm text-slate-500 dark:text-slate-400">Last Updated</div>
                      <div className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">2 min ago</div>
                    </div>
                    <div className="rounded-[24px] border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-700 dark:bg-slate-800/70">
                      <div className="text-sm text-slate-500 dark:text-slate-400">Admin Coverage</div>
                      <div className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">98%</div>
                    </div>
                    <div className="rounded-[24px] border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-700 dark:bg-slate-800/70">
                      <div className="text-sm text-slate-500 dark:text-slate-400">Active Workspaces</div>
                      <div className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">12</div>
                    </div>
                  </div>
                </section>

                <DepartmentOverview />

                <div className="flex flex-wrap gap-2 rounded-[24px] border border-slate-200/80 bg-white/70 p-2 shadow-sm backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/70">
                  {tabs.map((tab) => (
                    <button key={tab.id} type="button" onClick={() => setActiveTab(tab.id)} className={`rounded-2xl px-4 py-2 text-sm font-semibold transition ${activeTab === tab.id ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}`}>
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2 rounded-[24px] border border-slate-200/80 bg-white/70 px-4 py-3 shadow-sm backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/70">
                  <Search size={18} className="text-slate-400" />
                  <input value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Search departments, codes, admins, offices, status" className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400" aria-label="Search departments" />
                  <button type="button" onClick={() => setCommandOpen(true)} className="hidden items-center gap-2 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-500 sm:inline-flex dark:border-slate-700 dark:text-slate-400">
                    <Command size={14} /> Ctrl + K
                  </button>
                </div>

                {activeTab === 'departments' && (
                  <div className="space-y-6">
                    <Departments departments={filteredDepartments} selectedDepartment={selectedDepartment} onSelectDepartment={handleSelectDepartment} onToggleRowSelection={toggleRowSelection} selectedRows={selectedRows} setSearchTerm={setSearchTerm} setStatusFilter={setStatusFilter} setTypeFilter={setTypeFilter} setOfficeFilter={setOfficeFilter} setDeanFilter={setDeanFilter} setCreatedFilter={setCreatedFilter} onClose={handleCloseDepartmentDetails} />
                    <DepartmentSettings />
                  </div>
                )}

                {activeTab === 'admins' && <DepartmentAdministrators deans={adminsSeed} />}

                {activeTab === 'staffs' && <DepartmentStaff staff={staffSeed} />}
              </motion.div>
            </main>
          </div>
        </div>

        <FloatingActionButton onCreateDepartment={() => setIsCreateDialogOpen(true)} />

        <CreateDepartmentDialog open={isCreateDialogOpen} onClose={() => setIsCreateDialogOpen(false)} onSubmit={handleCreateDepartment} />

        {commandOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 p-4 pt-20" onClick={() => setCommandOpen(false)}>
            <div className="w-full max-w-xl rounded-[28px] border border-slate-200 bg-white p-4 shadow-2xl dark:border-slate-700 dark:bg-slate-900" onClick={(event) => event.stopPropagation()}>
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm dark:border-slate-700 dark:bg-slate-800">
                <Search size={16} className="text-slate-400" />
                <input autoFocus placeholder="Find actions, departments, filters..." className="w-full bg-transparent outline-none placeholder:text-slate-400" />
                <span className="rounded-full bg-slate-200 px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-600 dark:bg-slate-700 dark:text-slate-300">Esc</span>
              </div>
              <div className="mt-4 grid gap-2 text-sm text-slate-600 dark:text-slate-300">
                <button type="button" className="flex items-center justify-between rounded-2xl border border-slate-200 px-3 py-2 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"><span>Create Department</span><span className="text-xs text-slate-400">⌘ N</span></button>
                <button type="button" className="flex items-center justify-between rounded-2xl border border-slate-200 px-3 py-2 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"><span>Assign Administrator</span><span className="text-xs text-slate-400">⌘ A</span></button>
                <button type="button" className="flex items-center justify-between rounded-2xl border border-slate-200 px-3 py-2 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"><span>Export Data</span><span className="text-xs text-slate-400">⌘ E</span></button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
