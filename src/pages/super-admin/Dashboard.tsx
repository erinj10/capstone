import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../../components/super-admin/Sidebar'
import Topbar from '../../components/super-admin/Topbar'
import Overview from '../../modules/super-admin/Overview'
import DepartmentOverview from '../../modules/super-admin/DepartmentOverview'
import AnnouncementOverview from '../../modules/super-admin/AnnouncementOverview'
import StorageOverview from '../../modules/super-admin/StorageOverview'
import SecurityOverview from '../../modules/super-admin/SecurityOverview'
import SystemHealth from '../../modules/super-admin/SystemHealth'
import RecentActivities from '../../modules/super-admin/RecentActivities'
import QuickActions from '../../modules/super-admin/QuickActions'
import FloatingActionButton from '../../components/super-admin/FloatingActionButton'
import { useEffect, useState } from 'react'

export default function SuperAdminDashboardPage() {
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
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

  return (
    <div className={`${isDark ? 'dark' : ''}`}>
      <div className={`${isDark ? 'bg-[radial-gradient(circle_at_top_left,_rgba(250,204,21,0.12),_transparent_28%),linear-gradient(135deg,_#030712_0%,_#111827_100%)] text-slate-100' : 'bg-[radial-gradient(circle_at_top_left,_rgba(250,204,21,0.14),_transparent_28%),linear-gradient(135deg,_#ffffff_0%,_#f8fafc_100%)] text-slate-900'} min-h-screen`}>
        <div className="mx-auto flex min-h-screen w-full max-w-none flex-col lg:flex-row">
          <div className="hidden lg:block">
            <Sidebar collapsed={collapsed} onToggleCollapse={() => setCollapsed((value) => !value)} isDark={isDark} activePath="/super-admin" onNavigate={(path) => navigate(path)} />
          </div>

          {sidebarOpen && (
            <div className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden" onClick={() => setSidebarOpen(false)}>
              <div className="h-full w-[82%] max-w-[320px]" onClick={(event) => event.stopPropagation()}>
                <Sidebar collapsed={false} onToggleCollapse={() => setSidebarOpen(false)} mobile isDark={isDark} activePath="/super-admin" onNavigate={(path) => navigate(path)} />
              </div>
            </div>
          )}

          <div className="flex min-w-0 flex-1 flex-col">
            <Topbar onMenuClick={() => setSidebarOpen(true)} isDark={isDark} onToggleTheme={() => setIsDark((value: boolean) => !value)} />
            <main className="flex-1 overflow-y-auto p-3 sm:p-4 lg:p-6">
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="space-y-6">
                <section className="overflow-hidden rounded-[32px] border border-slate-200/80 bg-white/70 p-5 shadow-[0_30px_90px_-30px_rgba(15,23,42,0.24)] backdrop-blur-xl">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                      <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Welcome back, Super Admin</h1>
                      <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">Technological Institute of the Philippines – Quezon City • Active Academic Year 2026–2027</p>
                    </div>
                  </div>
                </section>

                <Overview />

                <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
                  <DepartmentOverview />
                  <div className="space-y-6">
                    <AnnouncementOverview />
                    <QuickActions />
                  </div>
                </section>

                <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
                  <RecentActivities />
                  <div className="space-y-6">
                    <StorageOverview />
                    <SecurityOverview />
                  </div>
                </section>

                <section>
                  <SystemHealth />
                </section>

              </motion.div>
            </main>
          </div>
        </div>
        <FloatingActionButton />
      </div>
    </div>
  )
}
