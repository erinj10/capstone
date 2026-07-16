import type { FilterOption, LibraryFile } from '../../types/library'
import LibraryModule from './LibraryModule'

const trashFiles: LibraryFile[] = [
  {
    id: 'trash-1',
    name: 'Old Payroll Summary',
    owner: 'Finance Admin',
    department: 'Finance',
    type: 'PDF',
    tags: ['payroll', 'archive'],
    previewLabel: 'Scheduled for permanent removal',
    description: 'Archived payroll summary moved to trash for retention review.',
    size: '3.2 MB',
    folder: 'Archive',
    ocrStatus: 'Ready',
    ocrText: 'The document includes historical salary and reimbursement references.',
    deletedDate: 'Jul 11, 2026',
    deletedBy: 'Finance Admin',
    daysRemaining: 12,
    versions: ['v1 • Moved to trash'],
    metadata: [{ label: 'Deleted By', value: 'Finance Admin' }, { label: 'Original Folder', value: 'Archive' }, { label: 'Days Remaining', value: '12' }],
  },
  {
    id: 'trash-2',
    name: 'Student Petition Draft',
    owner: 'Admissions',
    department: 'Admissions',
    type: 'DOCX',
    tags: ['petition', 'student'],
    previewLabel: 'Awaiting restoration or deletion',
    description: 'Draft petition moved to the trash after a review cycle.',
    size: '1.3 MB',
    folder: 'Admissions Drafts',
    ocrStatus: 'Needs Review',
    ocrText: 'The petition draft contains student personal data and needs a retention decision.',
    deletedDate: 'Jul 9, 2026',
    deletedBy: 'Admissions',
    daysRemaining: 7,
    versions: ['v2 • Draft archived to trash'],
    metadata: [{ label: 'Deleted By', value: 'Admissions' }, { label: 'Original Folder', value: 'Admissions Drafts' }, { label: 'Days Remaining', value: '7' }],
  },
]

const filterGroups: FilterOption[] = [
  { key: 'fileType', title: 'File Type', values: ['PDF', 'DOCX', 'PNG', 'XLSX'] },
]

export default function TrashFiles() {
  return (
    <LibraryModule
      eyebrow="Retention Panel"
      title="Trash"
      subtitle="Review deleted items with restore and permanent-delete actions before retention cleanup."
      files={trashFiles}
      filterGroups={filterGroups}
      stats={[{ label: 'Items in Trash', value: '14' }, { label: 'Auto-delete', value: '18 days' }, { label: 'Storage', value: '7.4 GB' }]}
      emptyTitle="Trash is empty"
      emptyDescription="Deleted documents will remain here temporarily with retention countdown details before automatic cleanup."
    />
  )
}
