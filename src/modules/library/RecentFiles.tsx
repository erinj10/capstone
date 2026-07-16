import type { FilterOption, LibraryFile } from '../../types/library'
import LibraryModule from './LibraryModule'

const recentFiles: LibraryFile[] = [
  {
    id: 'recent-1',
    name: 'Faculty Attendance Sheet',
    owner: 'R. Dela Cruz',
    department: 'Academics',
    type: 'XLSX',
    tags: ['attendance', 'faculty'],
    previewLabel: 'Updated earlier this morning',
    description: 'Daily attendance log for the faculty compliance review.',
    size: '845 KB',
    folder: 'Academic Records',
    ocrStatus: 'Ready',
    ocrText: 'Attendance report updated with 14 faculty members verified.',
    lastOpened: '12 min ago',
    lastModified: '1 hour ago',
    openedCount: 18,
    versions: ['v2 • Verified by department chair'],
    metadata: [{ label: 'Owner', value: 'R. Dela Cruz' }, { label: 'Department', value: 'Academics' }, { label: 'Last Opened', value: '12 min ago' }],
  },
  {
    id: 'recent-2',
    name: 'Procurement Notice',
    owner: 'J. Cruz',
    department: 'Finance',
    type: 'PDF',
    tags: ['procurement', 'notice'],
    previewLabel: 'Recently viewed for approval',
    description: 'Procurement update referencing supplier onboarding changes.',
    size: '1.5 MB',
    folder: 'Finance Inbox',
    ocrStatus: 'Processing',
    ocrText: 'The supplier onboarding notice includes revised due dates.',
    lastOpened: '34 min ago',
    lastModified: '2 hours ago',
    openedCount: 8,
    versions: ['v1 • Draft pending review'],
    metadata: [{ label: 'Owner', value: 'J. Cruz' }, { label: 'Department', value: 'Finance' }, { label: 'Last Opened', value: '34 min ago' }],
  },
]

const filterGroups: FilterOption[] = [
  { key: 'user', title: 'People', values: ['R. Dela Cruz', 'J. Cruz'] },
  { key: 'fileType', title: 'File Type', values: ['PDF', 'XLSX', 'DOCX', 'PPTX'] },
]

export default function RecentFiles() {
  return (
    <LibraryModule
      eyebrow="Library Workspace"
      title="Recent"
      subtitle="Track files that were recently opened, modified, or reviewed by your team."
      files={recentFiles}
      filterGroups={filterGroups}
      stats={[{ label: 'Today', value: '24 Files' }, { label: 'Average Time', value: '18m' }, { label: 'Most Opened', value: 'Attendance Sheet' }]}
      emptyTitle="No recent files"
      emptyDescription="As you browse the library, your recent activity will appear in a concise dashboard here."
    />
  )
}
