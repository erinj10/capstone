import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { Bell, Plus, Search } from 'lucide-react'
import AdminLayout from '../../layouts/AdminLayout'
import { Link } from 'react-router-dom'

const workspaces = [
  {
    name: 'Registrar Collaboration Hub',
    role: 'Owner',
    members: 24,
    activity: 'Updated 12 min ago',
    description: 'Shared documentation, approvals, announcements, and department coordination.',
    path: '/team-workspace/shared-folders',
  },
  {
    name: 'Admissions Review Circle',
    role: 'Joined',
    members: 16,
    activity: 'Active today',
    description: 'Review student records, approvals, and admissions follow-ups.',
    path: '/team-workspace/members',
  },
  {
    name: 'Academic Affairs Board',
    role: 'Member',
    members: 11,
    activity: 'Last updated yesterday',
    description: 'Collaboration space for faculty memos, shared policies, and documents.',
    path: '/team-workspace/announcements',
  },
]
import FloatingActionButton from '../../components/workspace/FloatingActionButton'

export default function TeamWorkspace() {
  const [showSearch, setShowSearch] = useState(false)

  return (
    <AdminLayout>
      <motion.main initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        <header className="flex flex-col gap-4 rounded-[28px] border border-slate-200/80 bg-white/80 p-5 shadow-[0_24px_70px_-30px_rgba(15,23,42,0.35)] backdrop-blur xl:flex-row xl:items-center xl:justify-between">
          <div>
            <nav className="mb-3 flex items-center gap-2 text-sm text-slate-500" aria-label="Breadcrumb">
              <span>Admin</span>
              <span>/</span>
              <span className="font-semibold text-slate-700">Team Workspace</span>
            </nav>
            <h1 className="text-2xl font-semibold text-slate-900">Department collaboration workspace</h1>
            <p className="mt-1 max-w-2xl text-sm text-slate-600">
              A polished collaboration hub for shared folders, approvals, team activity, and future real-time handoffs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowSearch((value: boolean) => !value)}
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-yellow-300 hover:bg-yellow-50"
              aria-label="Toggle workspace search"
            >
              <Search className="h-4 w-4" />
              Search workspace
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-yellow-300 hover:bg-yellow-50"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
              Inbox
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-3 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              <Plus className="h-4 w-4" />
              New workspace
            </button>
          </div>
        </header>

        <AnimatePresence mode="wait">
          {showSearch && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="rounded-[24px] border border-slate-200/80 bg-white/80 p-4 shadow-sm"
            >
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
                <div className="flex flex-1 items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2">
                  <Search className="h-4 w-4 text-slate-500" />
                  <input
                    className="w-full bg-transparent text-sm outline-none"
                    placeholder="Search documents, members, comments, folders, and tasks"
                    aria-label="Search workspace"
                  />
                </div>
                <div className="flex flex-wrap gap-2 text-sm text-slate-600">
                  <span className="rounded-full bg-yellow-100 px-3 py-1 font-medium text-yellow-700">Documents</span>
                  <span className="rounded-full bg-slate-100 px-3 py-1">Members</span>
                  <span className="rounded-full bg-slate-100 px-3 py-1">Announcements</span>
                  <span className="rounded-full bg-slate-100 px-3 py-1">Tasks</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <section className="rounded-[28px] border border-slate-200/80 bg-white/80 p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Your workspaces</h2>
              <p className="text-sm text-slate-600">A list of workspaces you created or joined for department collaboration.</p>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {workspaces.map((workspace) => (
              <Link
                key={workspace.name}
                to={workspace.path}
                className="rounded-[22px] border border-slate-200 bg-slate-50/70 p-4 transition hover:border-yellow-300 hover:bg-yellow-50"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-slate-900">{workspace.name}</h3>
                    <p className="mt-1 text-sm text-slate-600">{workspace.description}</p>
                  </div>
                  <span className="rounded-full bg-white px-2.5 py-1 text-xs font-medium text-slate-600">{workspace.role}</span>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-slate-600">
                  <span className="rounded-full bg-white px-2.5 py-1">{workspace.members} members</span>
                  <span className="rounded-full bg-white px-2.5 py-1">{workspace.activity}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <FloatingActionButton />
      </motion.main>
    </AdminLayout>
  )
}
