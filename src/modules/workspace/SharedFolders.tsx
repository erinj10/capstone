import { motion } from 'framer-motion'
import { Archive, Copy, ExternalLink, FolderOpen, Share2, Sparkles } from 'lucide-react'

const folders = [
  {
    name: 'Registrar Memoranda',
    owner: 'Alicia Dela Cruz',
    department: 'Registrar Office',
    files: 38,
    storage: '12.8 GB',
    modified: '2h ago',
    sharedWith: ['Finance', 'Admin'],
    permission: 'Can edit',
  },
  {
    name: 'Approval Packets',
    owner: 'Miguel Santos',
    department: 'Academic Affairs',
    files: 24,
    storage: '7.4 GB',
    modified: 'Today',
    sharedWith: ['Dean Office'],
    permission: 'View only',
  },
  {
    name: 'Student Records Review',
    owner: 'Rhea Bautista',
    department: 'Admissions',
    files: 19,
    storage: '4.2 GB',
    modified: 'Yesterday',
    sharedWith: ['Registrar', 'IT Support'],
    permission: 'Comment access',
  },
]

interface SharedFoldersProps {
  isLoading?: boolean
}

export default function SharedFolders({ isLoading = false }: SharedFoldersProps) {
  return (
    <section className="rounded-[28px] border border-slate-200/80 bg-white/80 p-4 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Shared folder center</h3>
          <p className="text-sm text-slate-600">Department folders prepared for collaboration and review.</p>
        </div>
        <button type="button" className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-3 py-2 text-sm font-semibold text-white">
          <Sparkles className="h-4 w-4" />
          New folder
        </button>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {isLoading ? (
          <div className="rounded-[20px] border border-slate-200 bg-slate-50/70 p-4 text-sm text-slate-500 lg:col-span-2">
            Loading shared folders…
          </div>
        ) : (
          folders.map((folder) => (
          <motion.article
            key={folder.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -3, scale: 1.01 }}
            className="rounded-[24px] border border-slate-200 bg-[linear-gradient(135deg,_rgba(249,250,251,0.96),_rgba(255,255,255,0.92))] p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-600">
                  <FolderOpen className="h-4 w-4 text-yellow-500" />
                  {folder.department}
                </div>
                <h4 className="text-lg font-semibold text-slate-900">{folder.name}</h4>
                <p className="mt-1 text-sm text-slate-600">Owned by {folder.owner}</p>
              </div>
              <span className="rounded-full bg-yellow-100 px-2.5 py-1 text-xs font-semibold text-yellow-700">
                {folder.permission}
              </span>
            </div>

            <div className="mt-4 grid gap-2 text-sm text-slate-600 sm:grid-cols-2">
              <div><span className="font-medium text-slate-700">Files:</span> {folder.files}</div>
              <div><span className="font-medium text-slate-700">Storage:</span> {folder.storage}</div>
              <div><span className="font-medium text-slate-700">Last modified:</span> {folder.modified}</div>
              <div><span className="font-medium text-slate-700">Shared with:</span> {folder.sharedWith.join(', ')}</div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {['Open', 'Preview', 'Share', 'Copy link', 'View files', 'Archive'].map((action) => (
                <button
                  key={action}
                  type="button"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:border-yellow-300 hover:bg-yellow-50"
                >
                  {action === 'Share' && <Share2 className="h-3.5 w-3.5" />}
                  {action === 'Copy link' && <Copy className="h-3.5 w-3.5" />}
                  {action === 'Open' && <FolderOpen className="h-3.5 w-3.5" />}
                  {action === 'Preview' && <ExternalLink className="h-3.5 w-3.5" />}
                  {action === 'View files' && <Archive className="h-3.5 w-3.5" />}
                  {action === 'Archive' && <Archive className="h-3.5 w-3.5" />}
                  {action}
                </button>
              ))}
            </div>
          </motion.article>
          ))
        )}
      </div>
    </section>
  )
}
