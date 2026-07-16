import { ArrowRight, BookOpen, Bug, CircleHelp, ClipboardList, MessageSquareText, Search, Sparkles, Video, FileText } from 'lucide-react'
import { motion } from 'framer-motion'
import type { HelpSectionKey } from './mockData'
import { announcements, helpArticles, releaseNotes, tickets } from './mockData'

interface HelpDashboardProps {
  onNavigate: (section: HelpSectionKey) => void
}

const metrics = [
  { label: 'Open Tickets', value: tickets.filter((ticket) => ticket.status === 'Open').length, accent: 'bg-amber-100 text-amber-700' },
  { label: 'Closed Tickets', value: tickets.filter((ticket) => ticket.status === 'Closed' || ticket.status === 'Resolved').length, accent: 'bg-emerald-100 text-emerald-700' },
  { label: 'Latest Version', value: releaseNotes[releaseNotes.length - 1]?.version ?? '1.2', accent: 'bg-yellow-100 text-yellow-700' },
]

const quickActions = [
  { label: 'Search Help', icon: Search, section: 'knowledge-base' as HelpSectionKey },
  { label: 'Submit Ticket', icon: MessageSquareText, section: 'tickets' as HelpSectionKey },
  { label: 'Report Bug', icon: Bug, section: 'report-bug' as HelpSectionKey },
  { label: 'Contact Support', icon: CircleHelp, section: 'contact-support' as HelpSectionKey },
  { label: 'View Tutorials', icon: Video, section: 'tutorials' as HelpSectionKey },
  { label: 'Download User Guide', icon: FileText, section: 'user-guides' as HelpSectionKey },
]

export default function HelpDashboard({ onNavigate }: HelpDashboardProps) {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
        {metrics.map((metric) => (
          <motion.div key={metric.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-[24px] border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900/80">
            <div className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${metric.accent}`}>{metric.label}</div>
            <p className="mt-4 text-3xl font-semibold text-slate-900 dark:text-white">{metric.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-[28px] border border-slate-200 bg-[linear-gradient(135deg,_rgba(250,204,21,0.15),_rgba(255,255,255,0.95))] p-6 shadow-sm dark:border-slate-700 dark:bg-slate-950/90">
          <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.24em] text-yellow-600">
            <Sparkles className="h-4 w-4" />
            Why administrators use this hub
          </div>
          <h3 className="mt-3 text-2xl font-semibold text-slate-900 dark:text-white">Everything support-related in one premium workspace.</h3>
          <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-300">Browse help articles, submit tickets, stay informed about release updates, and quickly reach the right support channels without leaving the admin area.</p>
          <button type="button" onClick={() => onNavigate('knowledge-base')} className="mt-5 inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white">
            Explore docs <ArrowRight className="h-4 w-4" />
          </button>
        </div>
        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900/80">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Quick actions</h3>
            <ClipboardList className="h-5 w-5 text-slate-400 dark:text-slate-400" />
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {quickActions.map((action) => {
              const Icon = action.icon
              return (
                <button key={action.label} type="button" onClick={() => onNavigate(action.section)} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-left text-sm font-medium text-slate-700 transition hover:-translate-y-0.5 hover:bg-white dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:bg-slate-800/80">
                  <div className="rounded-full bg-yellow-100 p-2 text-yellow-600 dark:bg-yellow-200/10 dark:text-yellow-300"><Icon className="h-4 w-4" /></div>
                  {action.label}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900/80">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Recently updated articles</h3>
            <BookOpen className="h-5 w-5 text-slate-400 dark:text-slate-400" />
          </div>
          <div className="mt-4 space-y-3">
            {helpArticles.slice(0, 3).map((article) => (
              <div key={article.id} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-950/70">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{article.title}</p>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{article.summary}</p>
                  </div>
                  <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-yellow-700 dark:bg-yellow-200/10 dark:text-yellow-300">{article.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900/80">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Latest update</h3>
            <Sparkles className="h-5 w-5 text-slate-400 dark:text-slate-400" />
          </div>
          <div className="mt-4 space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-950/70">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">Version {releaseNotes[releaseNotes.length - 1]?.version}</p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Released {releaseNotes[releaseNotes.length - 1]?.date}</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                {releaseNotes[releaseNotes.length - 1]?.improvements.slice(0, 2).map((improvement) => (
                  <li key={improvement} className="flex items-start gap-2">
                    <span className="mt-1 h-2 w-2 rounded-full bg-yellow-500" />
                    <span>{improvement}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-950/70">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">Announcements</p>
              <div className="mt-3 space-y-3">
                {announcements.slice(0, 2).map((announcement) => (
                  <div key={announcement.id} className="rounded-2xl border border-slate-200 bg-white/90 p-3 dark:border-slate-700 dark:bg-slate-900/80">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{announcement.title}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">{announcement.category}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
