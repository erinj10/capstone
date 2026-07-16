import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Sidebar from '../../components/super-admin/Sidebar'
import CollapsibleSection from '../../components/admin/CollapsibleSection'
import Topbar from '../../components/super-admin/Topbar'
import ProfileOverview from '../../modules/profile/ProfileOverview'
import SecurityOverview from '../../modules/profile/SecurityOverview'
import ActiveSessions from '../../modules/profile/ActiveSessions'
import LoginHistory from '../../modules/profile/LoginHistory'
import ConnectedDevices from '../../modules/profile/ConnectedDevices'
import NotificationPreferences from '../../modules/profile/NotificationPreferences'
import AppearanceSettings from '../../modules/profile/AppearanceSettings'
import AccountActivity from '../../modules/profile/AccountActivity'
import FloatingActionButton from '../../components/super-admin/FloatingActionButton'

export default function SuperAdminProfilePage() {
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
            <Sidebar collapsed={collapsed} onToggleCollapse={() => setCollapsed((value) => !value)} isDark={isDark} activePath="/super-admin/profile" onNavigate={(path) => navigate(path)} />
          </div>

          {sidebarOpen && (
            <div className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden" onClick={() => setSidebarOpen(false)}>
              <div className="h-full w-[82%] max-w-[320px]" onClick={(event) => event.stopPropagation()}>
                <Sidebar collapsed={false} onToggleCollapse={() => setSidebarOpen(false)} mobile isDark={isDark} activePath="/super-admin/profile" onNavigate={(path) => navigate(path)} />
              </div>
            </div>
          )}

          <div className="flex min-w-0 flex-1 flex-col">
            <Topbar onMenuClick={() => setSidebarOpen(true)} isDark={isDark} onToggleTheme={() => setIsDark((value: boolean) => !value)} />
            <main className="flex-1 overflow-y-auto p-3 sm:p-4 lg:p-6">
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-[28px] border border-slate-200/80 bg-white/70 px-4 py-3 shadow-[0_20px_60px_-30px_rgba(15,23,42,0.25)] backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-900/70">
                  <button type="button" onClick={() => navigate('/super-admin')} className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white/80 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200">
                    <ArrowLeft size={16} /> Back to dashboard
                  </button>
                </div>

                <ProfileOverview />

                <div className="space-y-4">
                  <CollapsibleSection title="Security center" subtitle="Review security posture and access controls" defaultOpen={false}>
                    <SecurityOverview />
                  </CollapsibleSection>

                  <CollapsibleSection title="Notification preferences" subtitle="Manage alerts and communication preferences" defaultOpen={false}>
                    <NotificationPreferences />
                  </CollapsibleSection>

                  <CollapsibleSection title="Account activity" subtitle="See recent account actions and history" defaultOpen={false}>
                    <AccountActivity />
                  </CollapsibleSection>

                  <CollapsibleSection title="Appearance preferences" subtitle="Adjust display and interface settings" defaultOpen={false}>
                    <AppearanceSettings />
                  </CollapsibleSection>

                  <CollapsibleSection title="Active sessions" subtitle="Monitor current sign-ins and trusted devices" defaultOpen={false}>
                    <ActiveSessions />
                  </CollapsibleSection>

                  <CollapsibleSection title="Login history" subtitle="Review recent sign-in activity" defaultOpen={false}>
                    <LoginHistory />
                  </CollapsibleSection>

                  <CollapsibleSection title="Connected devices" subtitle="View and manage registered endpoints" defaultOpen={false}>
                    <ConnectedDevices />
                  </CollapsibleSection>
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
