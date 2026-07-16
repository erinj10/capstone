import { motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronRight, UsersRound } from 'lucide-react'
import Sidebar from '../../components/super-admin/Sidebar'
import Topbar from '../../components/super-admin/Topbar'
import FloatingActionButton from '../../components/users/FloatingActionButton'
import AllUsers from '../../modules/users/AllUsers'
import SuspendedUsers from '../../modules/users/SuspendedUsers'
import UserActivity from '../../modules/users/UserActivity'
import UserSessions from '../../modules/users/UserSessions'

const tabs = [
  { id: 'all-users', label: 'All Users' },
  { id: 'suspended-users', label: 'Suspended Users' },
  { id: 'user-activity', label: 'User Activity' },
]

export default function UserManagementPage() {
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const [activeTab, setActiveTab] = useState('all-users')
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme-mode')
    return saved ? JSON.parse(saved) : false
  })

  useEffect(() => {
    localStorage.setItem('theme-mode', JSON.stringify(isDark))
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setSidebarOpen(false)
      }
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const tabContent = useMemo(() => {
    switch (activeTab) {
      case 'suspended-users':
        return <SuspendedUsers />
      case 'user-activity':
        return <UserActivity />
      default:
        return <AllUsers />
    }
  }, [activeTab])

  return (
    <div className={`${isDark ? 'dark' : ''}`}>
      <div className={`${isDark ? 'bg-[radial-gradient(circle_at_top_left,_rgba(250,204,21,0.12),_transparent_28%),linear-gradient(135deg,_#030712_0%,_#111827_100%)] text-slate-100' : 'bg-[radial-gradient(circle_at_top_left,_rgba(250,204,21,0.14),_transparent_28%),linear-gradient(135deg,_#ffffff_0%,_#f8fafc_100%)] text-slate-900'} min-h-screen`}>
        <div className="mx-auto flex min-h-screen w-full max-w-none flex-col lg:flex-row">
          <div className="hidden lg:block">
            <Sidebar collapsed={collapsed} onToggleCollapse={() => setCollapsed((value) => !value)} isDark={isDark} activePath="/super-admin/users" onNavigate={(path) => navigate(path)} />
          </div>

          {sidebarOpen && (
            <div className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden" onClick={() => setSidebarOpen(false)}>
              <div className="h-full w-[82%] max-w-[320px]" onClick={(event) => event.stopPropagation()}>
                <Sidebar collapsed={false} onToggleCollapse={() => setSidebarOpen(false)} mobile isDark={isDark} activePath="/super-admin/users" onNavigate={(path) => navigate(path)} />
              </div>
            </div>
          )}

          <div className="flex min-w-0 flex-1 flex-col">
            <Topbar onMenuClick={() => setSidebarOpen(true)} isDark={isDark} onToggleTheme={() => setIsDark((value: boolean) => !value)} />

            <main className="flex-1 overflow-y-auto p-3 sm:p-4 lg:p-6">
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="space-y-6">
                <section className="rounded-[32px] border border-slate-200/80 bg-white/70 p-5 shadow-[0_30px_90px_-30px_rgba(15,23,42,0.24)] backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/70 dark:shadow-[0_30px_90px_-30px_rgba(2,6,23,0.65)]">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-sm font-semibold text-amber-600 dark:text-amber-400">
                        <UsersRound size={16} /> User Management
                      </div>
                      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">Super Admin User Control Center</h1>
                      <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                        <span>Dashboard</span><ChevronRight size={14} /> <span className="font-semibold text-slate-900 dark:text-slate-100">User Management</span>
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button type="button" className="rounded-2xl border border-slate-200 bg-white/80 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-700">Add User</button>
                      <button type="button" className="rounded-2xl border border-slate-200 bg-white/80 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-700">Import Users</button>
                      <button type="button" className="rounded-2xl border border-slate-200 bg-white/80 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-700">Export Users</button>
                      <button type="button" className="rounded-2xl bg-slate-900 px-3 py-2 text-sm font-semibold text-white dark:bg-slate-100 dark:text-slate-900">Refresh</button>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-4 md:grid-cols-3">
                    <div className="rounded-[24px] border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-700 dark:bg-slate-800/70">
                      <div className="text-sm text-slate-500 dark:text-slate-400">Total Users</div>
                      <div className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">248</div>
                    </div>
                    <div className="rounded-[24px] border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-700 dark:bg-slate-800/70">
                      <div className="text-sm text-slate-500 dark:text-slate-400">Active Users</div>
                      <div className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">221</div>
                    </div>
                    <div className="rounded-[24px] border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-700 dark:bg-slate-800/70">
                      <div className="text-sm text-slate-500 dark:text-slate-400">Last Updated</div>
                      <div className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">2 min ago</div>
                    </div>
                  </div>
                </section>

                <div className="flex flex-wrap gap-2 rounded-[24px] border border-slate-200/80 bg-white/70 p-2 shadow-sm backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/70">
                  {tabs.map((tab) => (
                    <button key={tab.id} type="button" onClick={() => setActiveTab(tab.id)} className={`rounded-2xl px-4 py-2 text-sm font-semibold transition ${activeTab === tab.id ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}`}>
                      {tab.label}
                    </button>
                  ))}
                </div>

                {tabContent}

                <div className="grid gap-4 xl:grid-cols-[1fr]">
                  <div className="space-y-4">
                    <UserSessions />
                  </div>
                </div>
              </motion.div>
            </main>
          </div>
        </div>
        <FloatingActionButton />
      </div>
    </div>
  )
}
