import type { FilterOption, LibraryFile } from '../../types/library'
import LibraryModule from './LibraryModule'

const starredFiles: LibraryFile[] = [
  {
    id: 'starred-1',
    name: 'Board Resolution Draft',
    owner: 'L. Garcia',
    department: 'Administration',
    type: 'DOCX',
    tags: ['resolution', 'governance'],
    previewLabel: 'Pinned for fast review',
    description: 'Governance document awaiting final approval before publication.',
    size: '780 KB',
    folder: 'Executive Docs',
    ocrStatus: 'Ready',
    ocrText: 'The resolution contains three legal clauses for board review.',
    starDate: 'Jul 14, 2026',
    lastOpened: 'Yesterday',
    isStarred: true,
    versions: ['v2 • Edited by legal review'],
    metadata: [{ label: 'Starred', value: 'Jul 14, 2026' }, { label: 'Department', value: 'Administration' }, { label: 'Owner', value: 'L. Garcia' }],
  },
  {
    id: 'starred-2',
    name: 'Academic Calendar 2026',
    owner: 'M. Villanueva',
    department: 'Academics',
    type: 'PDF',
    tags: ['calendar', 'academic'],
    previewLabel: 'Everyday reference document',
    description: 'Updated academic calendar for the current term.',
    size: '2.2 MB',
    folder: 'Academic Records',
    ocrStatus: 'Ready',
    ocrText: 'The academic calendar contains regular term, midterm, and final exam timelines.',
    starDate: 'Jul 13, 2026',
    lastOpened: '2 days ago',
    isStarred: true,
    versions: ['v3 • Final publication copy'],
    metadata: [{ label: 'Starred', value: 'Jul 13, 2026' }, { label: 'Department', value: 'Academics' }, { label: 'Owner', value: 'M. Villanueva' }],
  },
]

const filterGroups: FilterOption[] = [
  { key: 'people', title: 'People', values: ['L. Garcia', 'M. Villanueva', 'A. Santos', 'J. Cruz'] },
  { key: 'fileType', title: 'File Type', values: ['PDF', 'DOCX', 'PPTX', 'XLSX'] },
]

export default function StarredFiles() {
  return (
    <LibraryModule
      eyebrow="Library Workspace"
      title="Starred"
      subtitle="Keep your priority documents within easy reach with a quick-access collection."
      files={starredFiles}
      filterGroups={filterGroups}
      stats={[{ label: 'Starred Files', value: '12' }, { label: 'Favorite Folders', value: '4' }, { label: 'Pinned Today', value: '2' }]}
      emptyTitle="No starred files"
      emptyDescription="Mark important documents with a star to create a curated workspace for your team."
    />
  )
}
