import type { FilterOption, LibraryFile } from '../../types/library'
import LibraryModule from './LibraryModule'

const sharedFiles: LibraryFile[] = [
  {
    id: 'shared-1',
    name: 'Registrar Memo 2026-07',
    owner: 'A. Santos',
    department: 'Registrar',
    type: 'PDF',
    tags: ['memo', 'registrar', 'approved'],
    previewLabel: 'Shared by Office of the Registrar',
    description: 'Quarterly memo with routing notes and sign-off placeholders.',
    size: '2.4 MB',
    folder: 'Shared Inbox',
    permission: 'View',
    ocrStatus: 'Ready',
    ocrText: 'The registrar office approved the quarterly faculty compliance follow-up memo.',
    sharedDate: 'Jul 12, 2026',
    lastModified: 'Jul 12, 2026',
    isShared: true,
    versions: ['v3 • Reviewed by Legal', 'v2 • Shared to faculty council'],
    activity: [{ time: '14 mins ago', action: 'Viewed by R. Dela Cruz' }],
    metadata: [{ label: 'Owner', value: 'A. Santos' }, { label: 'Department', value: 'Registrar' }, { label: 'Permission', value: 'View' }],
  },
  {
    id: 'shared-2',
    name: 'Campus Safety Briefing',
    owner: 'M. Reyes',
    department: 'Safety Office',
    type: 'DOCX',
    tags: ['safety', 'briefing'],
    previewLabel: 'Shared by Safety Office',
    description: 'Emergency response update distributed to department heads.',
    size: '1.1 MB',
    folder: 'Department Files',
    permission: 'Comment',
    ocrStatus: 'Needs Review',
    ocrText: 'Emergency response training scheduled for July 24, 2026.',
    sharedDate: 'Jul 10, 2026',
    lastModified: 'Jul 10, 2026',
    isShared: true,
    versions: ['v1 • Initial distribution'],
    metadata: [{ label: 'Owner', value: 'M. Reyes' }, { label: 'Department', value: 'Safety Office' }, { label: 'Permission', value: 'Comment' }],
  },
]

const filterGroups: FilterOption[] = [
  { key: 'user', title: 'People', values: ['A. Santos', 'M. Reyes', 'L. Garcia', 'J. Cruz'] },
  { key: 'fileType', title: 'File Type', values: ['PDF', 'DOCX', 'PPTX', 'XLSX'] },
]

export default function SharedFiles() {
  return (
    <LibraryModule
      eyebrow="Library Workspace"
      title="Shared with Me"
      subtitle="Review documents intentionally shared by departmental teams and external stakeholders."
      files={sharedFiles}
      filterGroups={filterGroups}
      stats={[{ label: 'Shared Files', value: '48' }, { label: 'Pending Review', value: '6' }, { label: 'Last Sync', value: '2m ago' }]}
      emptyTitle="No shared files"
      emptyDescription="When colleagues share documents with you, they will appear here with full context and metadata."
    />
  )
}
