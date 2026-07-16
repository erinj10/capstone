export type TicketStatus = 'Open' | 'In Progress' | 'Waiting for User' | 'Escalated' | 'Resolved' | 'Closed'
export type TicketPriority = 'Low' | 'Medium' | 'High' | 'Critical'
export type TicketCategory = 'Technical Issue' | 'OCR Issue' | 'Login & Account' | 'File Management' | 'Document Approval' | 'Storage Concern' | 'Permission Request' | 'Bug Report' | 'Feature Request' | 'Security Concern' | 'Other'

export interface TicketMessage {
  id: string
  author: string
  role: string
  timestamp: string
  message: string
  side: 'left' | 'right'
}

export interface InternalNote {
  id: string
  author: string
  date: string
  content: string
}

export interface TicketAttachment {
  id: string
  name: string
  type: 'pdf' | 'image' | 'document'
  size: string
}

export interface TicketRecord {
  id: string
  subject: string
  description: string
  submittedBy: string
  role: 'Department Administrator' | 'Staff'
  department: string
  category: TicketCategory
  priority: TicketPriority
  status: TicketStatus
  dateSubmitted: string
  lastUpdated: string
  archived: boolean
  tags: string[]
  conversation: TicketMessage[]
  notes: InternalNote[]
  attachments: TicketAttachment[]
}

export const ticketCategories: TicketCategory[] = [
  'Technical Issue',
  'OCR Issue',
  'Login & Account',
  'File Management',
  'Document Approval',
  'Storage Concern',
  'Permission Request',
  'Bug Report',
  'Feature Request',
  'Security Concern',
  'Other',
]

export const ticketDepartments = ['ICT Office', 'Registrar', 'Finance Office', 'Library Services', 'HR Office', 'Student Affairs']

export const mockTickets: TicketRecord[] = [
  {
    id: 'TIQ-1042',
    subject: 'OCR scanner fails for handwritten forms',
    description: 'The OCR queue is rejecting scanned answer sheets with low contrast and the processing status remains stuck.',
    submittedBy: 'Maria Santos',
    role: 'Department Administrator',
    department: 'Registrar',
    category: 'OCR Issue',
    priority: 'High',
    status: 'In Progress',
    dateSubmitted: '2026-07-14',
    lastUpdated: '2h ago',
    archived: false,
    tags: ['urgent', 'ocr'],
    conversation: [
      { id: 'm1', author: 'Maria Santos', role: 'Department Administrator', timestamp: '09:12', message: 'The upload process is failing for scanned forms after the latest batch update.', side: 'left' },
      { id: 'm2', author: 'Rafael Cruz', role: 'Super Admin', timestamp: '09:26', message: 'I have escalated the queue and am reviewing the OCR thresholds with engineering.', side: 'right' },
    ],
    notes: [
      { id: 'n1', author: 'Rafael Cruz', date: '2026-07-14', content: 'Escalated to the OCR pipeline team for review of threshold tuning.' },
    ],
    attachments: [
      { id: 'a1', name: 'sample-form.pdf', type: 'pdf', size: '1.8 MB' },
      { id: 'a2', name: 'scan-preview.png', type: 'image', size: '760 KB' },
    ],
  },
  {
    id: 'TIQ-1043',
    subject: 'Unable to access department storage archive',
    description: 'The dean is receiving permission errors when attempting to open shared storage folders for the current semester.',
    submittedBy: 'Jordan Lee',
    role: 'Staff',
    department: 'Library Services',
    category: 'Storage Concern',
    priority: 'Critical',
    status: 'Escalated',
    dateSubmitted: '2026-07-13',
    lastUpdated: '5h ago',
    archived: false,
    tags: ['permissions', 'storage'],
    conversation: [
      { id: 'm3', author: 'Jordan Lee', role: 'Staff', timestamp: '08:07', message: 'I can browse the storage list but I cannot open the archive folder.', side: 'left' },
      { id: 'm4', author: 'Rafael Cruz', role: 'Super Admin', timestamp: '08:20', message: 'I have flagged the access matrix and will review the role assignment now.', side: 'right' },
    ],
    notes: [
      { id: 'n2', author: 'Rafael Cruz', date: '2026-07-13', content: 'Reviewed storage permissions and linked the ticket to the role sync workflow.' },
    ],
    attachments: [{ id: 'a3', name: 'access-error.png', type: 'image', size: '294 KB' }],
  },
  {
    id: 'TIQ-1044',
    subject: 'Approval workflow not showing document status',
    description: 'The document approval panel does not display the latest reviewer decision for pending clearance requests.',
    submittedBy: 'Ariana Dela Cruz',
    role: 'Department Administrator',
    department: 'Finance Office',
    category: 'Document Approval',
    priority: 'Medium',
    status: 'Waiting for User',
    dateSubmitted: '2026-07-12',
    lastUpdated: '1d ago',
    archived: false,
    tags: ['approval', 'workflow'],
    conversation: [
      { id: 'm5', author: 'Ariana Dela Cruz', role: 'Department Administrator', timestamp: '16:55', message: 'The request queue is showing old approval states even after review completion.', side: 'left' },
      { id: 'm6', author: 'Rafael Cruz', role: 'Super Admin', timestamp: '17:08', message: 'I will confirm the reviewer history and send an update once the status is verified.', side: 'right' },
    ],
    notes: [],
    attachments: [{ id: 'a4', name: 'approval-log.docx', type: 'document', size: '420 KB' }],
  },
  {
    id: 'TIQ-1045',
    subject: 'Login issue after password reset',
    description: 'The user cannot sign in even after resetting the password and clearing the browser cache.',
    submittedBy: 'Nico Villanueva',
    role: 'Staff',
    department: 'HR Office',
    category: 'Login & Account',
    priority: 'High',
    status: 'Open',
    dateSubmitted: '2026-07-11',
    lastUpdated: '2d ago',
    archived: false,
    tags: ['auth'],
    conversation: [
      { id: 'm7', author: 'Nico Villanueva', role: 'Staff', timestamp: '10:40', message: 'The new password is accepted but the session still fails to initialize.', side: 'left' },
    ],
    notes: [],
    attachments: [],
  },
  {
    id: 'TIQ-1046',
    subject: 'Request for archive export feature',
    description: 'The team would like a dedicated export option for archived documents to support external review sessions.',
    submittedBy: 'Carla Mendoza',
    role: 'Department Administrator',
    department: 'Student Affairs',
    category: 'Feature Request',
    priority: 'Low',
    status: 'Resolved',
    dateSubmitted: '2026-07-09',
    lastUpdated: '3d ago',
    archived: true,
    tags: ['export'],
    conversation: [],
    notes: [{ id: 'n3', author: 'Rafael Cruz', date: '2026-07-10', content: 'Feature request captured and routed to the roadmap backlog.' }],
    attachments: [],
  },
]
