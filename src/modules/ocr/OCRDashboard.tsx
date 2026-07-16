import { motion } from 'framer-motion'
import { BarChart3, ChevronRight, FileText, ScanSearch, Search, Upload, Workflow } from 'lucide-react'
import OCRStatCard from '../../components/ocr/OCRStatCard'

interface OCRDashboardProps {
  onAction: (action: string) => void
  hasDocuments: boolean
  documentsCount: number
  uploadMessage?: string
}

const stats = [
  { title: 'Completed', value: '1', trend: 'Ready for review', icon: <FileText className="h-5 w-5" /> },
  { title: 'Processing', value: '1', trend: 'Currently running', icon: <Workflow className="h-5 w-5" /> },
  { title: 'Waiting', value: '4', trend: 'Queued for start', icon: <Search className="h-5 w-5" /> },
  { title: 'Failed', value: '0', trend: 'Needs attention', icon: <ScanSearch className="h-5 w-5" /> },
]

const quickActions = [
  { id: 'upload', title: 'Upload Document', description: 'Queue a new OCR intake workflow', icon: <Upload className="h-5 w-5" /> },
  { id: 'scan', title: 'Scan Hardcopy', description: 'Digitize paper records with a guided scanner workspace', icon: <ScanSearch className="h-5 w-5" /> },
  { id: 'batch', title: 'View Document', description: 'Open the current document in the OCR workspace', icon: <Workflow className="h-5 w-5" /> },
  { id: 'search', title: 'OCR Search', description: 'Search extracted text and indexed metadata', icon: <Search className="h-5 w-5" /> },
  { id: 'history', title: 'OCR History', description: 'View recent OCR activity and document outcomes', icon: <BarChart3 className="h-5 w-5" /> },
]

export default function OCRDashboard({ onAction, hasDocuments, documentsCount, uploadMessage }: OCRDashboardProps) {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="px-1 py-2">
        <div className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
          <span className="text-slate-700 dark:text-slate-300">Dashboard</span>
          <ChevronRight className="h-4 w-4 text-slate-500 dark:text-slate-400" />
          <span className="text-slate-900 dark:text-white">OCR Center</span>
        </div>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">OCR Center</h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          {hasDocuments ? `${documentsCount} document${documentsCount > 1 ? 's' : ''} available for OCR review.` : 'No OCR documents have been queued yet.'}
        </p>
        {uploadMessage ? <p className="mt-2 text-sm font-medium text-emerald-600">{uploadMessage}</p> : null}
      </motion.div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <OCRStatCard key={item.title} {...item} />
        ))}
      </section>

      <section className="rounded-[28px] border border-yellow-500/20 bg-white/90 p-5 shadow-[0_20px_50px_rgba(15,23,42,0.08)] dark:border-slate-800 dark:bg-slate-950/95">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Quick actions</h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Launch OCR intake or scanning workflows instantly</p>
          </div>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {quickActions.map((action) => (
            <motion.button key={action.title} whileHover={{ y: -2, scale: 1.01 }} onClick={() => onAction(action.id)} type="button" className="rounded-[22px] border border-yellow-500/20 bg-yellow-500/10 p-4 text-left shadow-sm transition hover:bg-yellow-500/15 dark:border-yellow-400/20 dark:bg-yellow-500/15 dark:text-white dark:hover:bg-yellow-500/20">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-yellow-400/15 text-yellow-600">{action.icon}</div>
              <p className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">{action.title}</p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-200">{action.description}</p>
            </motion.button>
          ))}
        </div>
      </section>
    </div>
  )
}
