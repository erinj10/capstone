import { AnimatePresence, motion } from 'framer-motion'
import { ChevronRight, Command, PanelLeftOpen, Search as SearchIcon, Sparkles, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import AdminLayout from '../../layouts/AdminLayout'
import SearchBar from '../../components/help/SearchBar'
import FloatingActionButton from '../../components/help/FloatingActionButton'
import EmptyState from '../../components/help/EmptyState'
import SkeletonLoader from '../../components/help/SkeletonLoader'
import HelpDashboard from '../../modules/help/HelpDashboard'
import KnowledgeBase from '../../modules/help/KnowledgeBase'
import FAQ from '../../modules/help/FAQ'
import Tutorials from '../../modules/help/Tutorials'
import UserGuides from '../../modules/help/UserGuides'
import SupportTickets from '../../modules/help/SupportTickets'
import TicketDetails from '../../modules/help/TicketDetails'
import ReportBug from '../../modules/help/ReportBug'
import FeatureRequests from '../../modules/help/FeatureRequests'
import ContactSupport from '../../modules/help/ContactSupport'
import Announcements from '../../modules/help/Announcements'
import ReleaseNotes from '../../modules/help/ReleaseNotes'
import Feedback from '../../modules/help/Feedback'
import { helpArticles, helpFaqs, helpSections, popularArticles, recentSearches, searchSuggestions, tickets } from '../../modules/help/mockData'
import type { HelpSectionKey } from '../../modules/help/mockData'

export default function HelpSupport() {
  const [activeSection, setActiveSection] = useState<HelpSectionKey>('dashboard')
  const [searchTerm, setSearchTerm] = useState('')
  const [showCommandPalette, setShowCommandPalette] = useState(false)
  const [showSearchResults, setShowSearchResults] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [selectedTicketId, setSelectedTicketId] = useState('T-1042')

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 650)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setShowCommandPalette(true)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const sectionMeta = useMemo(() => ({
    dashboard: { title: 'Help & Support', breadcrumb: 'Dashboard' },
    'knowledge-base': { title: 'Knowledge Base', breadcrumb: 'Knowledge Base' },
    faq: { title: 'FAQ', breadcrumb: 'FAQ' },
    tutorials: { title: 'Tutorials', breadcrumb: 'Tutorials' },
    'user-guides': { title: 'User Guides', breadcrumb: 'User Guides' },
    tickets: { title: 'Support Tickets', breadcrumb: 'Support Tickets' },
    'ticket-details': { title: 'Ticket Details', breadcrumb: 'Support Tickets / Details' },
    'report-bug': { title: 'Report a Bug', breadcrumb: 'Report Bug' },
    'feature-requests': { title: 'Feature Requests', breadcrumb: 'Feature Requests' },
    'contact-support': { title: 'Contact Support', breadcrumb: 'Contact' },
    announcements: { title: 'Announcements', breadcrumb: 'Announcements' },
    'release-notes': { title: 'Release Notes', breadcrumb: 'Release Notes' },
    feedback: { title: 'Feedback', breadcrumb: 'Feedback' },
  }), [])

  const searchResults = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()
    if (!query) return []

    const articleResults = helpArticles.filter((article) => [article.title, article.summary, article.category].join(' ').toLowerCase().includes(query))
    const faqResults = helpFaqs.filter((item) => [item.question, item.answer, item.topic].join(' ').toLowerCase().includes(query))
    const ticketResults = tickets.filter((ticket) => [ticket.subject, ticket.category].join(' ').toLowerCase().includes(query))

    return [...articleResults.map((item) => ({ type: 'Article', label: item.title })), ...faqResults.map((item) => ({ type: 'FAQ', label: item.question })), ...ticketResults.map((item) => ({ type: 'Ticket', label: item.subject }))]
  }, [searchTerm])

  const renderModule = () => {
    if (isLoading) {
      return <SkeletonLoader />
    }

    if (activeSection === 'dashboard') {
      return <HelpDashboard onNavigate={setActiveSection} />
    }

    if (activeSection === 'knowledge-base') {
      return <KnowledgeBase searchTerm={searchTerm} onSearch={setSearchTerm} />
    }

    if (activeSection === 'faq') {
      return <FAQ />
    }

    if (activeSection === 'tutorials') {
      return <Tutorials />
    }

    if (activeSection === 'user-guides') {
      return <UserGuides />
    }

    if (activeSection === 'tickets') {
      return <SupportTickets onViewTicket={(id) => { setSelectedTicketId(id); setActiveSection('ticket-details') }} />
    }

    if (activeSection === 'ticket-details') {
      return <TicketDetails ticketId={selectedTicketId} />
    }

    if (activeSection === 'report-bug') {
      return <ReportBug />
    }

    if (activeSection === 'feature-requests') {
      return <FeatureRequests />
    }

    if (activeSection === 'contact-support') {
      return <ContactSupport />
    }

    if (activeSection === 'announcements') {
      return <Announcements />
    }

    if (activeSection === 'release-notes') {
      return <ReleaseNotes />
    }

    if (activeSection === 'feedback') {
      return <Feedback />
    }

    return null
  }

  return (
    <AdminLayout>
      <div className="space-y-5">
        <div className="flex flex-col gap-4 rounded-[28px] border border-slate-200/80 bg-white/80 p-4 shadow-[0_24px_80px_-20px_rgba(15,23,42,0.16)] backdrop-blur dark:border-slate-700/80 dark:bg-slate-900/70 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.24em] text-yellow-600">
              <Sparkles className="h-4 w-4" />
              T.I.Pro-File help center
            </div>
            <div className="mt-2 flex items-center gap-2 text-slate-600 dark:text-slate-300">
              <span className="text-lg font-semibold text-slate-900 dark:text-white">{sectionMeta[activeSection].title}</span>
              <ChevronRight className="h-4 w-4" />
              <span className="dark:text-slate-300">{sectionMeta[activeSection].breadcrumb}</span>
            </div>
          </div>
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 px-3 py-2 shadow-sm dark:border-slate-700 dark:bg-slate-900/70">
              <button type="button" onClick={() => setShowCommandPalette(true)} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                <Command className="h-4 w-4" />
                <span>Search help</span>
              </button>
              <span className="rounded-full bg-slate-900 px-2 py-1 text-[11px] font-semibold text-white">Ctrl K</span>
            </div>
          </div>
        </div>

        <div className="grid gap-5 xl:grid-cols-[260px_minmax(0,1fr)]">
          <aside className="rounded-[28px] border border-slate-200/80 bg-[linear-gradient(135deg,_rgba(255,255,255,0.95),_rgba(253,250,240,0.92))] p-4 shadow-[0_24px_80px_-25px_rgba(15,23,42,0.2)] dark:border-slate-700/80 dark:bg-slate-950/95 dark:bg-[linear-gradient(135deg,_rgba(15,23,42,0.95),_rgba(15,23,42,0.9))]">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-300">Support navigation</h2>
              <button type="button" className="rounded-full border border-slate-200 bg-white p-2 text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 xl:hidden">
                <PanelLeftOpen className="h-4 w-4" />
              </button>
            </div>
            <nav className="mt-4 space-y-1" aria-label="Help support sections">
              {helpSections.map((section) => {
                const active = activeSection === section.id
                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => setActiveSection(section.id)}
                    className={`flex w-full items-center justify-between rounded-2xl px-3 py-3 text-left text-sm font-medium transition ${active ? 'bg-yellow-400 text-slate-950 shadow-sm shadow-yellow-200 dark:bg-yellow-500/20 dark:text-slate-950 dark:shadow-yellow-500/15' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:bg-slate-900/80 dark:hover:bg-slate-800/70'}`}
                  >
                    <span>{section.label}</span>
                    {active && <ChevronRight className="h-4 w-4" />}
                  </button>
                )
              })}
            </nav>
          </aside>

          <div className="space-y-4">
            <div className="rounded-[28px] border border-slate-200/80 bg-white/80 p-4 shadow-[0_24px_80px_-25px_rgba(15,23,42,0.16)] backdrop-blur dark:border-slate-700/80 dark:bg-slate-900/70">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-500">Global help search</p>
                  <p className="text-sm text-slate-600 dark:text-slate-300">Search across articles, FAQs, tickets, release notes, and announcements.</p>
                </div>
                <SearchBar value={searchTerm} onChange={(value) => { setSearchTerm(value); setShowSearchResults(Boolean(value)) }} placeholder="Search documentation or tickets" />
              </div>

              {showSearchResults && (
                <div className="mt-4 rounded-3xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-700 dark:bg-slate-900/70">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">Search suggestions</p>
                    <button type="button" onClick={() => { setSearchTerm(''); setShowSearchResults(false) }} className="text-sm text-slate-500 dark:text-slate-300">Clear</button>
                  </div>
                  {!searchTerm ? (
                    <div className="mt-4 grid gap-3 md:grid-cols-3">
                      {searchSuggestions.map((item) => <div key={item} className="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200">{item}</div>)}
                    </div>
                  ) : searchResults.length === 0 ? (
                    <div className="mt-4">
                      <EmptyState title="No search results found" description="Try a broader keyword or browse by category to find the right documentation." actionLabel="Open Knowledge Base" onAction={() => setActiveSection('knowledge-base')} />
                    </div>
                  ) : (
                    <div className="mt-4 space-y-2">
                      {searchResults.slice(0, 6).map((result, index) => (
                        <button key={`${result.type}-${index}`} type="button" onClick={() => setActiveSection('knowledge-base')} className="flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-white px-3 py-3 text-left text-sm text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200">
                          <span>{result.label}</span>
                          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:bg-slate-900/70 dark:text-slate-300">{result.type}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="rounded-[28px] border border-slate-200/80 bg-white/80 p-4 shadow-[0_24px_80px_-25px_rgba(15,23,42,0.16)] backdrop-blur dark:border-slate-700/80 dark:bg-slate-900/70">
              {renderModule()}
            </div>
          </div>
        </div>

        <FloatingActionButton onSelect={setActiveSection} />

        <AnimatePresence>
          {showCommandPalette && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/40 px-4 py-16 backdrop-blur-sm">
              <motion.div initial={{ y: -12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -8, opacity: 0 }} className="w-full max-w-2xl rounded-[28px] border border-slate-200 bg-white p-4 shadow-2xl">
                <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3">
                  <SearchIcon className="h-4 w-4 text-slate-400" />
                  <input autoFocus value={searchTerm} onChange={(event) => { setSearchTerm(event.target.value); setShowSearchResults(Boolean(event.target.value)) }} className="w-full border-none bg-transparent text-sm outline-none" placeholder="Search articles, FAQs, and tickets" />
                  <button type="button" onClick={() => setShowCommandPalette(false)} className="rounded-full border border-slate-200 bg-white p-2 text-slate-500">
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Recent searches</p>
                    <div className="mt-2 space-y-2">
                      {recentSearches.map((item) => <div key={item} className="rounded-2xl border border-slate-200 px-3 py-2 text-sm text-slate-600 dark:text-slate-200">{item}</div>)}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Popular articles</p>
                    <div className="mt-2 space-y-2">
                      {popularArticles.map((item) => <button key={item} type="button" onClick={() => { setActiveSection('knowledge-base'); setShowCommandPalette(false) }} className="w-full rounded-2xl border border-slate-200 px-3 py-2 text-left text-sm text-slate-600 dark:text-slate-200">{item}</button>)}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AdminLayout>
  )
}
