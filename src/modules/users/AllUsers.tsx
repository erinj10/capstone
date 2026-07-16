import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Users, ShieldCheck, Clock3, BadgeCheck, RefreshCcw } from 'lucide-react'
import UserStatsCard from '../../components/users/UserStatsCard'
import UserToolbar from '../../components/users/UserToolbar'
import UserFilters from '../../components/users/UserFilters'
import BulkActionBar from '../../components/users/BulkActionBar'
import UserTable from '../../components/users/UserTable'
import UserDrawer from '../../components/users/UserDrawer'
import EmptyState from '../../components/users/EmptyState'
import type { LucideIcon } from 'lucide-react'

interface UserRow {
  id: number
  name: string
  employeeId: string
  email: string
  department: string
  role: string
  status: string
  lastLogin: string
  createdDate: string
  phone: string
  office: string
  position: string
  username: string
  passwordChanged: string
  activeSessions: number
  loginAttempts: number
  uploadedFiles: number
  ocrDocuments: number
  aiDrafts: number
  storageUsed: string
}

interface UserTableRow {
  id: number
  name: string
  employeeId: string
  email: string
  department: string
  role: string
  status: string
  lastLogin: string
  createdDate: string
  phone: string
  office: string
  position: string
}

const usersSeed: UserRow[] = [
  { id: 1, name: 'Alex Mendoza', employeeId: 'TIP-2024-001', email: 'alex.mendoza@tip.edu.ph', department: 'IT', role: 'Department Admin', status: 'Active', lastLogin: '2h ago', createdDate: '2024-01-10', phone: '+63 912 345 6789', office: 'Bldg. A – 204', position: 'Systems Administrator', username: 'alexm', passwordChanged: '5 days ago', activeSessions: 2, loginAttempts: 0, uploadedFiles: 184, ocrDocuments: 41, aiDrafts: 37, storageUsed: '1.2 GB' },
  { id: 2, name: 'Maria Santos', employeeId: 'TIP-2024-002', email: 'maria.santos@tip.edu.ph', department: 'HR', role: 'Faculty', status: 'Pending', lastLogin: '1d ago', createdDate: '2024-02-08', phone: '+63 917 234 5678', office: 'Bldg. C – 110', position: 'HR Officer', username: 'marias', passwordChanged: '14 days ago', activeSessions: 1, loginAttempts: 1, uploadedFiles: 62, ocrDocuments: 12, aiDrafts: 9, storageUsed: '420 MB' },
  { id: 3, name: 'Jasper Lee', employeeId: 'TIP-2024-003', email: 'jasper.lee@tip.edu.ph', department: 'Finance', role: 'Staff', status: 'Locked', lastLogin: '5d ago', createdDate: '2024-03-16', phone: '+63 918 789 4521', office: 'Bldg. B – 322', position: 'Finance Analyst', username: 'jasperl', passwordChanged: '32 days ago', activeSessions: 0, loginAttempts: 4, uploadedFiles: 94, ocrDocuments: 18, aiDrafts: 7, storageUsed: '810 MB' },
  { id: 4, name: 'Rina Cruz', employeeId: 'TIP-2024-004', email: 'rina.cruz@tip.edu.ph', department: 'Library', role: 'Staff', status: 'Suspended', lastLogin: '9d ago', createdDate: '2024-04-01', phone: '+63 922 456 1234', office: 'Library Annex', position: 'Librarian', username: 'rinac', passwordChanged: '19 days ago', activeSessions: 0, loginAttempts: 3, uploadedFiles: 133, ocrDocuments: 28, aiDrafts: 15, storageUsed: '690 MB' },
  { id: 5, name: 'Noah Villanueva', employeeId: 'TIP-2024-005', email: 'noah.villanueva@tip.edu.ph', department: 'Admissions', role: 'Faculty', status: 'Active', lastLogin: '3h ago', createdDate: '2024-05-12', phone: '+63 923 113 2211', office: 'Bldg. D – 118', position: 'Admissions Officer', username: 'noahv', passwordChanged: '2 days ago', activeSessions: 1, loginAttempts: 0, uploadedFiles: 77, ocrDocuments: 22, aiDrafts: 21, storageUsed: '560 MB' },
]

const stats = [
  { title: 'Total Users', value: 248, description: 'Institution-wide accounts', icon: Users as LucideIcon, accent: 'bg-amber-100 text-amber-700', filter: 'reset' as const },
  { title: 'Super Admin', value: 1, description: 'Full system control', icon: ShieldCheck as LucideIcon, accent: 'bg-emerald-100 text-emerald-700', filter: 'role' as const, filterValue: 'Super Admin' },
  { title: 'Suspended Users', value: 14, description: 'Pending review', icon: Clock3 as LucideIcon, accent: 'bg-rose-100 text-rose-700', filter: 'status' as const, filterValue: 'Suspended' },
  { title: 'Department Admins', value: 18, description: 'Leadership access', icon: BadgeCheck as LucideIcon, accent: 'bg-sky-100 text-sky-700', filter: 'role' as const, filterValue: 'Department Admin' },
  { title: 'Staff Members', value: 143, description: 'Operational roles', icon: Users as LucideIcon, accent: 'bg-violet-100 text-violet-700', filter: 'role' as const, filterValue: 'Staff' },
  { title: 'Locked Accounts', value: 9, description: 'Security lockout', icon: ShieldCheck as LucideIcon, accent: 'bg-amber-100 text-amber-700', filter: 'status' as const, filterValue: 'Locked' },
]

export default function AllUsers() {
  const [searchValue, setSearchValue] = useState('')
  const [role, setRole] = useState('all')
  const [department, setDepartment] = useState('all')
  const [status, setStatus] = useState('all')
  const [accountType, setAccountType] = useState('all')
  const [selectedIds, setSelectedIds] = useState<number[]>([])
  const [selectedUser, setSelectedUser] = useState<UserRow | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const [showPalette, setShowPalette] = useState(false)

  const filteredUsers = useMemo(() => {
    return usersSeed.filter((user) => {
      const matchesSearch = [user.name, user.email, user.employeeId, user.department, user.role, user.username].some((field) => field.toLowerCase().includes(searchValue.toLowerCase()))
      const matchesRole = role === 'all' || user.role === role
      const matchesDepartment = department === 'all' || user.department === department
      const matchesStatus = status === 'all' || user.status === status
      const matchesAccountType = accountType === 'all' || user.role.includes(accountType) || user.department.includes(accountType)
      return matchesSearch && matchesRole && matchesDepartment && matchesStatus && matchesAccountType
    })
  }, [searchValue, role, department, status, accountType])

  const toggleSelect = (id: number) => {
    setSelectedIds((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  }

  const handleStatsClick = (filter: string, filterValue?: string) => {
    if (filter === 'reset') {
      setRole('all')
      setDepartment('all')
      setStatus('all')
      setAccountType('all')
      return
    }

    if (filter === 'role' && filterValue) {
      setRole(filterValue)
      setDepartment('all')
      setStatus('all')
      setAccountType('all')
      return
    }

    if (filter === 'status' && filterValue) {
      setStatus(filterValue)
      setRole('all')
      setDepartment('all')
      setAccountType('all')
    }
  }

  const openUser = (user: UserTableRow) => {
    const fullUser = usersSeed.find((item) => item.id === user.id)
    if (fullUser) {
      setSelectedUser(fullUser)
      setDrawerOpen(true)
    }
  }

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28 }} className="space-y-5">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => (
          <UserStatsCard key={stat.title} {...stat} onClick={() => handleStatsClick(stat.filter, stat.filterValue)} />
        ))}
      </div>

      <UserToolbar searchValue={searchValue} onSearchChange={setSearchValue} onOpenFilters={() => setShowFilters((value) => !value)} onOpenCommandPalette={() => setShowPalette(true)} />

      {showFilters && (
        <UserFilters role={role} department={department} status={status} accountType={accountType} onRoleChange={setRole} onDepartmentChange={setDepartment} onStatusChange={setStatus} onAccountTypeChange={setAccountType} />
      )}

      {selectedIds.length > 0 && (
        <BulkActionBar selectedCount={selectedIds.length} onActivate={() => {}} onSuspend={() => {}} onDelete={() => {}} onAssignRole={() => {}} onAssignDepartment={() => {}} onExport={() => {}} />
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[24px] border border-slate-200/80 bg-white/80 px-4 py-3 shadow-sm dark:border-slate-700 dark:bg-slate-900/80">
        <div>
          <p className="text-lg font-semibold text-slate-900 dark:text-slate-100">User Directory</p>
          <p className="text-sm text-slate-500 dark:text-slate-400">{filteredUsers.length} matching accounts</p>
        </div>
        <button type="button" className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700">
          <RefreshCcw size={15} /> Refresh
        </button>
      </div>

      {filteredUsers.length > 0 ? (
        <UserTable users={filteredUsers} selectedIds={selectedIds} onToggleSelect={toggleSelect} onOpenUser={openUser} />
      ) : (
        <EmptyState title="No users found" description="Your current filter set returned no matches. Adjust the search or reset the filters to continue." />
      )}

      <UserDrawer user={selectedUser} open={drawerOpen} onClose={() => setDrawerOpen(false)} />

      {showPalette && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/40 p-4" onClick={() => setShowPalette(false)}>
          <div className="w-full max-w-xl rounded-[28px] border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-700 dark:bg-slate-900" onClick={(event) => event.stopPropagation()}>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">Command palette</p>
            <h3 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">Find users, actions, or reports</h3>
            <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">Press Enter to open the selected action. This is a UI-only placeholder for future backend integration.</div>
          </div>
        </div>
      )}
    </motion.div>
  )
}
