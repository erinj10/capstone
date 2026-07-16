import { motion } from 'framer-motion'
import { BellRing, FolderTree, ImagePlus, Lock, SlidersHorizontal, Users } from 'lucide-react'

interface WorkspaceSettingsProps {
  isLoading?: boolean
}

export default function WorkspaceSettings({ isLoading = false }: WorkspaceSettingsProps) {
  return (
    <section className="rounded-[28px] border border-slate-200/80 bg-white/80 p-4 shadow-sm">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-slate-900">Workspace settings</h3>
        <p className="text-sm text-slate-600">Configuration controls prepared for future collaboration policies.</p>
      </div>

      <div className="space-y-3">
        {isLoading ? (
          <div className="rounded-[20px] border border-slate-200 bg-slate-50/70 p-4 text-sm text-slate-500">
            Loading settings…
          </div>
        ) : (
          [
          { label: 'Workspace name', value: 'Registrar Collaboration Hub', icon: FolderTree },
          { label: 'File sharing permissions', value: 'Restricted to department members', icon: Lock },
          { label: 'Default folder', value: 'Approval Packets', icon: SlidersHorizontal },
          { label: 'Notifications', value: 'Daily digest + urgent alerts', icon: BellRing },
          { label: 'Member roles', value: 'Admin / Reviewer / Contributor', icon: Users },
          { label: 'Department logo', value: 'Uploaded and ready', icon: ImagePlus },
        ].map(({ label, value, icon: Icon }) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between rounded-[20px] border border-slate-200 bg-slate-50/70 px-3 py-3"
          >
            <div className="flex items-center gap-2 text-sm text-slate-700">
              <Icon className="h-4 w-4 text-yellow-500" />
              <span className="font-medium">{label}</span>
            </div>
            <span className="text-sm text-slate-600">{value}</span>
          </motion.div>
          ))
        )}
      </div>
    </section>
  )
}
