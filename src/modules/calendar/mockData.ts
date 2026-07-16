export type CalendarCategory =
  | 'Document Deadline'
  | 'Approval Meeting'
  | 'OCR Processing Schedule'
  | 'Archive Review'
  | 'Retention Expiration'
  | 'Department Announcement'
  | 'Team Meeting'
  | 'Task Reminder'
  | 'Personal Reminder'
  | 'Document Review'

export type CalendarPriority = 'High' | 'Medium' | 'Low'
export type CalendarStatus = 'Scheduled' | 'Running' | 'Completed' | 'Pending' | 'In Review' | 'Cancelled'

export interface CalendarEvent {
  id: string
  title: string
  description: string
  start: Date
  end: Date
  category: CalendarCategory
  department: string
  priority: CalendarPriority
  status: CalendarStatus
  assignedUser: string
  participants: string[]
  relatedDocuments: string[]
  attachments: string[]
  reminderMinutes: number
  location: string
}

export interface DashboardStat {
  title: string
  value: string
  delta: string
  progress: number
  icon: string
  accent: string
}

export interface DeadlineItem {
  id: string
  title: string
  dueDate: string
  department: string
  priority: CalendarPriority
  relatedDocument: string
  status: 'Open' | 'In Review' | 'Critical'
}

export interface DepartmentEventItem {
  id: string
  title: string
  department: string
  organizer: string
  date: string
  time: string
  participants: number
  relatedDocuments: string[]
  status: 'Confirmed' | 'Pending' | 'Needs Review'
}

export interface OcrScheduleItem {
  id: string
  documentName: string
  scheduledDate: string
  ocrType: string
  estimatedDuration: string
  status: 'Scheduled' | 'Running' | 'Completed' | 'Failed' | 'Cancelled'
}

export interface ApprovalStep {
  id: string
  label: string
  status: 'Completed' | 'In Review' | 'Pending'
  detail: string
  date: string
}

export interface RetentionItem {
  id: string
  title: string
  dueDate: string
  type: 'Archive' | 'Retention' | 'Review' | 'Deletion'
  warning: 'High' | 'Medium' | 'Low'
}

export interface ReminderItem {
  id: string
  title: string
  when: string
  recurrence: 'Daily' | 'Weekly' | 'Monthly' | 'Custom'
  category: string
}

export const dashboardStats: DashboardStat[] = [
  { title: 'Upcoming Document Deadlines', value: '24', delta: '+6 this week', progress: 78, icon: '📄', accent: 'from-amber-400 to-yellow-500' },
  { title: 'Pending Approvals', value: '11', delta: '3 require sign-off', progress: 64, icon: '✅', accent: 'from-emerald-400 to-green-500' },
  { title: 'OCR Jobs Scheduled', value: '18', delta: '+4 today', progress: 72, icon: '🤖', accent: 'from-sky-400 to-blue-500' },
  { title: 'Department Events', value: '9', delta: '2 high priority', progress: 58, icon: '📅', accent: 'from-violet-400 to-purple-500' },
  { title: 'Expiring Documents', value: '7', delta: '2 urgent', progress: 81, icon: '⚠️', accent: 'from-rose-400 to-red-500' },
  { title: 'Completed Tasks', value: '143', delta: '+19 this month', progress: 88, icon: '🎯', accent: 'from-cyan-400 to-teal-500' },
  { title: 'Active Reminders', value: '15', delta: '5 due before noon', progress: 69, icon: '🔔', accent: 'from-orange-400 to-amber-500' },
  { title: 'Document Reviews Due', value: '6', delta: '1 pending escalation', progress: 53, icon: '📝', accent: 'from-indigo-400 to-indigo-600' },
]

export const calendarEvents: CalendarEvent[] = [
  {
    id: 'evt-1',
    title: 'Memorandum Release Review',
    description: 'Finalize the memorandum release package for the registrar office.',
    start: new Date(2026, 6, 15, 9, 0),
    end: new Date(2026, 6, 15, 10, 30),
    category: 'Document Deadline',
    department: 'Office of the Registrar',
    priority: 'High',
    status: 'Scheduled',
    assignedUser: 'M. Santos',
    participants: ['A. Cruz', 'J. Villanueva'],
    relatedDocuments: ['Memo-REG-104', 'Approval Packet'],
    attachments: ['release-checklist.pdf'],
    reminderMinutes: 30,
    location: 'Conference Room A',
  },
  {
    id: 'evt-2',
    title: 'Approval Workflow Review',
    description: 'Review the approval chain for the QA memorandum.',
    start: new Date(2026, 6, 16, 13, 0),
    end: new Date(2026, 6, 16, 14, 0),
    category: 'Approval Meeting',
    department: 'Quality Assurance',
    priority: 'Medium',
    status: 'In Review',
    assignedUser: 'L. Rivera',
    participants: ['C. Dela Cruz', 'P. Gomez'],
    relatedDocuments: ['QA-Approval-201'],
    attachments: ['approval-summary.pdf'],
    reminderMinutes: 60,
    location: 'Virtual Room',
  },
  {
    id: 'evt-3',
    title: 'OCR Batch 42',
    description: 'Process incoming student documents for archival digitization.',
    start: new Date(2026, 6, 17, 8, 0),
    end: new Date(2026, 6, 17, 11, 0),
    category: 'OCR Processing Schedule',
    department: 'Records Management',
    priority: 'High',
    status: 'Running',
    assignedUser: 'R. Tan',
    participants: ['Automation Queue'],
    relatedDocuments: ['Batch-42', 'Archive Intake'],
    attachments: ['job-specs.pdf'],
    reminderMinutes: 20,
    location: 'OCR Cluster 1',
  },
  {
    id: 'evt-4',
    title: 'Retention Review Week',
    description: 'Review documents nearing retention policy thresholds.',
    start: new Date(2026, 6, 19, 10, 0),
    end: new Date(2026, 6, 19, 12, 0),
    category: 'Retention Expiration',
    department: 'Records Office',
    priority: 'High',
    status: 'Pending',
    assignedUser: 'N. Flores',
    participants: ['T. Mendoza'],
    relatedDocuments: ['Retention Review List'],
    attachments: ['policy.pdf'],
    reminderMinutes: 90,
    location: 'Archive Room',
  },
  {
    id: 'evt-5',
    title: 'Department Announcement',
    description: 'Share updated document lifecycle policy for all departments.',
    start: new Date(2026, 6, 21, 14, 0),
    end: new Date(2026, 6, 21, 15, 0),
    category: 'Department Announcement',
    department: 'Admin Office',
    priority: 'Low',
    status: 'Completed',
    assignedUser: 'E. Lim',
    participants: ['All departments'],
    relatedDocuments: ['Policy Memo'],
    attachments: ['announcement.pdf'],
    reminderMinutes: 60,
    location: 'Campus-wide',
  },
]

export const deadlines: DeadlineItem[] = [
  { id: 'd-1', title: 'Document Submission', dueDate: 'Jul 16 • 09:00', department: 'Registrar', priority: 'High', relatedDocument: 'Memo-REG-104', status: 'Critical' },
  { id: 'd-2', title: 'Approval Due Date', dueDate: 'Jul 18 • 16:00', department: 'QA', priority: 'Medium', relatedDocument: 'QA-Approval-201', status: 'In Review' },
  { id: 'd-3', title: 'Archive Schedule', dueDate: 'Jul 21 • 10:30', department: 'Records', priority: 'High', relatedDocument: 'Archive Intake', status: 'Open' },
  { id: 'd-4', title: 'OCR Completion', dueDate: 'Jul 24 • 13:00', department: 'OCR', priority: 'Medium', relatedDocument: 'Batch-42', status: 'Open' },
  { id: 'd-5', title: 'Document Expiration', dueDate: 'Jul 27 • 17:00', department: 'Legal', priority: 'High', relatedDocument: 'Retention List', status: 'Critical' },
  { id: 'd-6', title: 'Retention Policy Review', dueDate: 'Jul 30 • 11:00', department: 'Admin', priority: 'Low', relatedDocument: 'Policy Memo', status: 'Open' },
]

export const departmentEvents: DepartmentEventItem[] = [
  { id: 'dep-1', title: 'Document review session', department: 'Registrar', organizer: 'M. Santos', date: 'Jul 15', time: '09:00', participants: 6, relatedDocuments: ['Memo-REG-104'], status: 'Confirmed' },
  { id: 'dep-2', title: 'Archive audit meeting', department: 'Records', organizer: 'N. Flores', date: 'Jul 17', time: '13:30', participants: 4, relatedDocuments: ['Archive Intake'], status: 'Pending' },
  { id: 'dep-3', title: 'Policy alignment workshop', department: 'Admin Office', organizer: 'E. Lim', date: 'Jul 20', time: '10:00', participants: 8, relatedDocuments: ['Policy Memo'], status: 'Needs Review' },
]

export const ocrSchedules: OcrScheduleItem[] = [
  { id: 'ocr-1', documentName: 'Student Clearance Pack', scheduledDate: 'Jul 15 • 08:00', ocrType: 'Batch Scan', estimatedDuration: '45 mins', status: 'Scheduled' },
  { id: 'ocr-2', documentName: 'Enrollment Forms', scheduledDate: 'Jul 16 • 10:30', ocrType: 'High Volume', estimatedDuration: '2 hrs', status: 'Running' },
  { id: 'ocr-3', documentName: 'Registrar Memoranda', scheduledDate: 'Jul 18 • 14:00', ocrType: 'Document Classification', estimatedDuration: '30 mins', status: 'Completed' },
  { id: 'ocr-4', documentName: 'QA Review Pack', scheduledDate: 'Jul 20 • 15:30', ocrType: 'Structured OCR', estimatedDuration: '1 hr', status: 'Failed' },
]

export const approvalSteps: ApprovalStep[] = [
  { id: 'app-1', label: 'Submitted', status: 'Completed', detail: 'Repository intake completed', date: 'Jul 10' },
  { id: 'app-2', label: 'Under Review', status: 'In Review', detail: 'Registrar and QA reviewers active', date: 'Jul 12' },
  { id: 'app-3', label: 'Approved', status: 'Pending', detail: 'Awaiting final sign-off', date: 'Jul 16' },
  { id: 'app-4', label: 'Completed', status: 'Pending', detail: 'Ready for release', date: 'Jul 18' },
]

export const retentionItems: RetentionItem[] = [
  { id: 'ret-1', title: 'Archive Intake Ledger', dueDate: 'Jul 20', type: 'Archive', warning: 'High' },
  { id: 'ret-2', title: 'Financial Audit Records', dueDate: 'Jul 24', type: 'Retention', warning: 'Medium' },
  { id: 'ret-3', title: 'Policy Review Pack', dueDate: 'Jul 29', type: 'Review', warning: 'Low' },
  { id: 'ret-4', title: 'Expired Temporary Files', dueDate: 'Aug 01', type: 'Deletion', warning: 'High' },
]

export const reminders: ReminderItem[] = [
  { id: 'rem-1', title: 'OCR Processing', when: '08:00 • Daily', recurrence: 'Daily', category: 'Automation' },
  { id: 'rem-2', title: 'Approval Deadlines', when: '15:00 • Weekly', recurrence: 'Weekly', category: 'Workflow' },
  { id: 'rem-3', title: 'Document Expiration', when: '17:00 • Monthly', recurrence: 'Monthly', category: 'Compliance' },
  { id: 'rem-4', title: 'Archive Review', when: '10:30 • Custom', recurrence: 'Custom', category: 'Archive' },
  { id: 'rem-5', title: 'Personal Notes', when: '19:00 • Daily', recurrence: 'Daily', category: 'Personal' },
]

export const eventTypes = ['All categories', 'Document Deadline', 'Approval Meeting', 'OCR Processing Schedule', 'Archive Review', 'Retention Expiration', 'Department Announcement', 'Team Meeting', 'Task Reminder', 'Personal Reminder', 'Document Review']
export const departments = ['All departments', 'Office of the Registrar', 'Quality Assurance', 'Records Management', 'Records Office', 'Admin Office']
export const priorities = ['All priorities', 'High', 'Medium', 'Low']
export const statuses = ['All statuses', 'Scheduled', 'Running', 'Completed', 'Pending', 'In Review', 'Cancelled']
export const users = ['All users', 'M. Santos', 'L. Rivera', 'R. Tan', 'N. Flores', 'E. Lim']
