import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../../components/super-admin/Sidebar'
import Topbar from '../../components/super-admin/Topbar'
import FloatingActionButton from '../../components/storage/FloatingActionButton'
import StorageHeader from '../../components/storage/StorageHeader'
import StorageSettingsModal from '../../components/storage/StorageSettingsModal'
import StorageDashboard from '../../modules/storage/StorageDashboard'
import StorageFiles from '../../modules/storage/StorageFiles'
import StorageUsage from '../../modules/storage/StorageUsage'
import { storageSummary } from '../../mock/storageData'

export default function StorageManagementPage() {
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme-mode')
    return saved ? JSON.parse(saved) : false
  })
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [lastSync, setLastSync] = useState('just now')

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
            <Sidebar collapsed={collapsed} onToggleCollapse={() => setCollapsed((value) => !value)} isDark={isDark} activePath="/super-admin/storage" onNavigate={(path) => navigate(path)} />
          </div>

          {sidebarOpen && (
            <div className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden" onClick={() => setSidebarOpen(false)}>
              <div className="h-full w-[82%] max-w-[320px]" onClick={(event) => event.stopPropagation()}>
                <Sidebar collapsed={false} onToggleCollapse={() => setSidebarOpen(false)} mobile isDark={isDark} activePath="/super-admin/storage" onNavigate={(path) => navigate(path)} />
              </div>
            </div>
          )}

          <div className="flex min-w-0 flex-1 flex-col">
            <Topbar onMenuClick={() => setSidebarOpen(true)} isDark={isDark} onToggleTheme={() => setIsDark((value: boolean) => !value)} />

            <main className="flex-1 overflow-y-auto p-3 sm:p-4 lg:p-6">
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="space-y-6">
                <StorageHeader
                  institutionName="Technological Institute of the Philippines – Quezon City"
                  lastSync={lastSync}
                  onOpenSettings={() => setSettingsOpen(true)}
                  onRefresh={() => {
                    setLastSync('just now')
                  }}
                  onExport={() => window.alert('Mock export complete')} 
                />

                <StorageDashboard summary={storageSummary} />
                <StorageUsage />
                <StorageFiles />
              </motion.div>
            </main>
          </div>
        </div>

        <FloatingActionButton
          onOpenSettings={() => setSettingsOpen(true)}
          onRefresh={() => setLastSync('just now')}
          onExport={() => window.alert('Mock export complete')}
        />

        <StorageSettingsModal
          open={settingsOpen}
          onClose={() => setSettingsOpen(false)}
          onSave={() => {
            setLastSync('saved')
            setSettingsOpen(false)
          }}
          onReset={() => setLastSync('defaults restored')}
        />
      </div>
    </div>
  )
}
