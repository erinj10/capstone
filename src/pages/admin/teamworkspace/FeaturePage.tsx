import { motion } from 'framer-motion'
import { ArrowLeft, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import AdminLayout from '../../../layouts/AdminLayout'

interface FeaturePageProps {
  title: string
  description: string
  eyebrow: string
  children: ReactNode
  backTo?: string
  actions?: ReactNode
}

export default function FeaturePage({ title, description, eyebrow, children, backTo = '/team-workspace', actions }: FeaturePageProps) {
  return (
    <AdminLayout>
      <motion.main initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        <header className="rounded-[28px] border border-slate-200/80 bg-white/80 p-5 shadow-[0_20px_65px_-30px_rgba(15,23,42,0.28)] backdrop-blur">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-yellow-100 px-3 py-1 text-sm font-medium text-yellow-700">
                <Sparkles className="h-4 w-4" />
                {eyebrow}
              </div>
              <h1 className="text-2xl font-semibold text-slate-900">{title}</h1>
              <p className="mt-2 max-w-2xl text-sm text-slate-600">{description}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {actions}
              <Link
                to={backTo}
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-yellow-300 hover:bg-yellow-50"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to workspace
              </Link>
            </div>
          </div>
        </header>

        <div className="rounded-[28px] border border-slate-200/80 bg-white/80 p-3 shadow-sm backdrop-blur">
          {children}
        </div>
      </motion.main>
    </AdminLayout>
  )
}
