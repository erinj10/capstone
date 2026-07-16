export type HelpSectionKey = 'dashboard' | 'knowledge-base' | 'faq' | 'tutorials' | 'user-guides' | 'tickets' | 'ticket-details' | 'report-bug' | 'feature-requests' | 'contact-support' | 'announcements' | 'release-notes' | 'feedback'

export type TicketStatus = 'Open' | 'In Progress' | 'Waiting' | 'Resolved' | 'Closed'

export interface HelpArticle {
  id: string
  title: string
  summary: string
  category: string
  readTime: string
  updatedAt: string
  icon: string
  favorite?: boolean
  featured?: boolean
}

export interface HelpFaq {
  id: string
  question: string
  answer: string
  topic: string
}

export interface Tutorial {
  id: string
  title: string
  description: string
  duration: string
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  category: string
  badge: string
}

export interface UserGuide {
  id: string
  title: string
  version: string
  updatedAt: string
  icon: string
}

export interface Ticket {
  id: string
  subject: string
  category: string
  priority: 'Low' | 'Medium' | 'High' | 'Critical'
  status: TicketStatus
  createdAt: string
  updatedAt: string
  assignedTo: string
}

export interface Announcement {
  id: string
  title: string
  category: string
  priority: 'High' | 'Medium' | 'Low'
  publishedAt: string
  details: string
}

export interface ReleaseNote {
  id: string
  version: string
  date: string
  features: string[]
  improvements: string[]
  bugFixes: string[]
}

export interface FeatureRequest {
  id: string
  title: string
  module: string
  priority: 'Low' | 'Medium' | 'High'
  benefit: string
  submittedAt: string
}

export interface SupportChannel {
  id: string
  title: string
  details: string
  hint: string
  icon: string
}

export const helpSections: Array<{ id: HelpSectionKey; label: string; shortLabel: string }> = [
  { id: 'dashboard', label: 'Help Dashboard', shortLabel: 'Dashboard' },
  { id: 'knowledge-base', label: 'Knowledge Base', shortLabel: 'Knowledge Base' },
  { id: 'faq', label: 'FAQ', shortLabel: 'FAQ' },
  { id: 'tutorials', label: 'Tutorials', shortLabel: 'Tutorials' },
  { id: 'user-guides', label: 'User Guides', shortLabel: 'User Guides' },
  { id: 'tickets', label: 'Support Tickets', shortLabel: 'Tickets' },
  { id: 'report-bug', label: 'Report a Bug', shortLabel: 'Report Bug' },
  { id: 'feature-requests', label: 'Feature Requests', shortLabel: 'Feature Requests' },
  { id: 'contact-support', label: 'Contact Support', shortLabel: 'Contact' },
  { id: 'announcements', label: 'Announcements', shortLabel: 'Announcements' },
  { id: 'release-notes', label: 'Release Notes', shortLabel: 'Release Notes' },
  { id: 'feedback', label: 'Feedback', shortLabel: 'Feedback' },
]

export const helpCategories = [
  { id: 'getting-started', label: 'Getting Started', count: 4, icon: 'Sparkles' },
  { id: 'dashboard', label: 'Dashboard', count: 3, icon: 'LayoutGrid' },
  { id: 'files', label: 'File Management', count: 4, icon: 'FolderOpen' },
  { id: 'ocr', label: 'OCR Center', count: 3, icon: 'ScanSearch' },
  { id: 'search', label: 'Smart Search', count: 3, icon: 'Search' },
  { id: 'workspace', label: 'Team Workspace', count: 3, icon: 'Users' },
  { id: 'calendar', label: 'Calendar', count: 2, icon: 'CalendarDays' },
  { id: 'settings', label: 'Department Settings', count: 2, icon: 'ShieldCheck' },
  { id: 'security', label: 'Security', count: 2, icon: 'Lock' },
  { id: 'troubleshooting', label: 'Troubleshooting', count: 3, icon: 'Wrench' },
]

export const helpArticles: HelpArticle[] = [
  {
    id: 'a1',
    title: 'Getting started with T.I.Pro-File',
    summary: 'Learn the essentials for navigating the admin workspace and accessing your department tools.',
    category: 'Getting Started',
    readTime: '4 min',
    updatedAt: '2 days ago',
    icon: 'Sparkles',
    favorite: true,
    featured: true,
  },
  {
    id: 'a2',
    title: 'How to upload and manage institutional files',
    summary: 'Review the best practices for uploads, folder organization, versioning, and retention.',
    category: 'File Management',
    readTime: '6 min',
    updatedAt: '1 week ago',
    icon: 'FolderOpen',
  },
  {
    id: 'a3',
    title: 'OCR Center workflow and validation tips',
    summary: 'Keep scanned documents accurate with queue management, validation, and review best practices.',
    category: 'OCR Center',
    readTime: '5 min',
    updatedAt: '3 days ago',
    icon: 'ScanSearch',
  },
  {
    id: 'a4',
    title: 'Search smarter with filters and saved views',
    summary: 'Use smart search, saved filters, and metadata to find documents faster.',
    category: 'Smart Search',
    readTime: '3 min',
    updatedAt: '5 days ago',
    icon: 'Search',
  },
  {
    id: 'a5',
    title: 'Collaborating in Team Workspace',
    summary: 'Coordinate tasks, approvals, and announcements with your team in one place.',
    category: 'Team Workspace',
    readTime: '7 min',
    updatedAt: '4 days ago',
    icon: 'Users',
  },
  {
    id: 'a6',
    title: 'Managing department settings and access',
    summary: 'Adjust permissions, notifications, and profile preferences without disrupting approvals.',
    category: 'Department Settings',
    readTime: '4 min',
    updatedAt: '6 days ago',
    icon: 'ShieldCheck',
  },
]

export const helpFaqs: HelpFaq[] = [
  { id: 'f1', question: 'Why am I unable to log in?', topic: 'Login Issues', answer: 'Check your role permissions, browser session, and cached credentials. If the issue persists, our support team can verify your access.' },
  { id: 'f2', question: 'Why are my files not uploading?', topic: 'File Upload', answer: 'Ensure the file type is supported, the document size is within policy limits, and the upload window is not blocked by browser extensions.' },
  { id: 'f3', question: 'How accurate is OCR processing?', topic: 'OCR Processing', answer: 'OCR quality depends on scan clarity, orientation, and image contrast. The center includes validation steps to review and correct recognition issues.' },
  { id: 'f4', question: 'Can I use AI features without changing workflows?', topic: 'AI Features', answer: 'Yes. AI-assisted drafting and suggestions are available as optional support tools and do not replace your current approval flow.' },
  { id: 'f5', question: 'How do I share a file securely?', topic: 'Sharing Files', answer: 'Sharing uses department-level permissions, access expiration, and audit-friendly history for internal collaboration.' },
  { id: 'f6', question: 'What is the difference between version history and restore?', topic: 'Version History', answer: 'Version history keeps prior document snapshots, while restore reverts the current document to a selected version.' },
]

export const tutorials: Tutorial[] = [
  { id: 't1', title: 'Admin workspace walkthrough', description: 'A guided tour of dashboards, file tools, and department controls.', duration: '12 min', difficulty: 'Beginner', category: 'Onboarding', badge: 'New' },
  { id: 't2', title: 'OCR Center essentials', description: 'Learn how to process, review, and validate institutional scans.', duration: '18 min', difficulty: 'Intermediate', category: 'OCR', badge: 'Popular' },
  { id: 't3', title: 'Advanced smart search', description: 'Discover advanced filters, saved searches, and efficient discovery workflows.', duration: '15 min', difficulty: 'Advanced', category: 'Search', badge: 'Tip' },
]

export const userGuides: UserGuide[] = [
  { id: 'g1', title: 'Administrator Guide', version: 'v3.1', updatedAt: 'Apr 12, 2026', icon: 'BookOpen' },
  { id: 'g2', title: 'OCR User Guide', version: 'v2.4', updatedAt: 'Apr 02, 2026', icon: 'ScanSearch' },
  { id: 'g3', title: 'File Management Guide', version: 'v2.9', updatedAt: 'Mar 28, 2026', icon: 'FolderOpen' },
  { id: 'g4', title: 'Smart Search Guide', version: 'v1.8', updatedAt: 'Mar 18, 2026', icon: 'Search' },
]

export const tickets: Ticket[] = [
  { id: 'T-1042', subject: 'OCR queue stalled after upload', category: 'OCR Center', priority: 'High', status: 'Open', createdAt: 'Jun 10', updatedAt: '1h ago', assignedTo: 'A. Dela Cruz' },
  { id: 'T-1038', subject: 'Unable to share folder with committee', category: 'Workspace', priority: 'Medium', status: 'In Progress', createdAt: 'Jun 08', updatedAt: '3h ago', assignedTo: 'M. Santos' },
  { id: 'T-1029', subject: 'Calendar event sync issue', category: 'Calendar', priority: 'Low', status: 'Waiting', createdAt: 'Jun 05', updatedAt: 'Yesterday', assignedTo: 'J. Rivera' },
  { id: 'T-1017', subject: 'Missing approval history entry', category: 'Workflow', priority: 'Medium', status: 'Resolved', createdAt: 'Jun 01', updatedAt: '2 days ago', assignedTo: 'R. Lim' },
]

export const announcements: Announcement[] = [
  { id: 'n1', title: 'Scheduled maintenance for reporting tools', category: 'Maintenance', priority: 'High', publishedAt: 'Jun 14', details: 'The reporting and analytics services will be briefly unavailable on Saturday at 10:00 PM.' },
  { id: 'n2', title: 'New OCR validation enhancements', category: 'Release', priority: 'Medium', publishedAt: 'Jun 10', details: 'Improved validation cues and clearer confidence indicators for scanned documents.' },
  { id: 'n3', title: 'Security advisory for shared links', category: 'Security', priority: 'High', publishedAt: 'Jun 06', details: 'Updated guidance for access expiration and permission sharing remains in effect.' },
]

export const releaseNotes: ReleaseNote[] = [
  {
    id: 'r1',
    version: '1.0',
    date: 'Feb 2026',
    features: ['Landing Page', 'Login Experience', 'Admin Dashboard'],
    improvements: ['Improved navigation', 'Department-first layout'],
    bugFixes: ['Resolved sidebar overflow on smaller screens'],
  },
  {
    id: 'r2',
    version: '1.1',
    date: 'Apr 2026',
    features: ['OCR Center', 'Smart Search'],
    improvements: ['Search performance tuning', 'Cleaner metadata views'],
    bugFixes: ['Fixed document thumbnails on older browsers'],
  },
  {
    id: 'r3',
    version: '1.2',
    date: 'Jun 2026',
    features: ['Team Workspace', 'Calendar', 'Department Settings'],
    improvements: ['Enhanced collaboration cards', 'Faster task switching'],
    bugFixes: ['Resolved duplicate notifications in shared folders'],
  },
]

export const featureRequests: FeatureRequest[] = [
  { id: 'fr1', title: 'Bulk approval reminders', module: 'Workflow', priority: 'High', benefit: 'Reduce missed approvals during peak periods.', submittedAt: '3 days ago' },
  { id: 'fr2', title: 'Document comparison view', module: 'File Management', priority: 'Medium', benefit: 'Compare revisions side-by-side for faster review.', submittedAt: '1 week ago' },
]

export const supportChannels: SupportChannel[] = [
  { id: 'c1', title: 'Email Support', details: 'support@tiprofile.edu.ph', hint: 'Responds within one business day', icon: 'Mail' },
  { id: 'c2', title: 'Phone Support', details: '+63 2 8911 0000', hint: 'Available 8:00 AM – 5:00 PM', icon: 'Phone' },
  { id: 'c3', title: 'Live Chat', details: 'Future integration', hint: 'Planned for upcoming release', icon: 'MessageCircle' },
  { id: 'c4', title: 'IT Help Desk', details: 'Room 214 • Admin Office', hint: 'For urgent campus issues', icon: 'Building2' },
]

export const searchSuggestions = ['How to upload files', 'OCR queue issues', 'Calendar sync', 'FAQ', 'Release notes']
export const recentSearches = ['Smart search filters', 'Department settings', 'Shared folders']
export const popularArticles = ['Getting started', 'OCR workflow', 'Team workspace collaboration']
