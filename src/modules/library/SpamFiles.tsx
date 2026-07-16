import type { FilterOption, LibraryFile } from '../../types/library'
import LibraryModule from './LibraryModule'

const spamFiles: LibraryFile[] = [
  {
    id: 'spam-1',
    name: 'Suspicious Upload – Unknown Source',
    owner: 'System Review',
    department: 'Security',
    type: 'ZIP',
    tags: ['suspicious', 'archive'],
    previewLabel: 'Flagged for review',
    description: 'Archive package uploaded from an unrecognized source and parked in quarantine.',
    size: '18.4 MB',
    folder: 'Quarantine',
    ocrStatus: 'Needs Review',
    ocrText: 'This archive contains several documents with inconsistent metadata.',
    flaggedDate: 'Jul 14, 2026',
    riskLevel: 'High',
    status: 'Suspicious',
    source: 'Unknown Source',
    versions: ['v1 • Quarantined for policy review'],
    metadata: [{ label: 'Risk', value: 'High' }, { label: 'Reason', value: 'Unknown source' }, { label: 'Flagged', value: 'Jul 14, 2026' }],
  },
  {
    id: 'spam-2',
    name: 'Duplicate Notice Packet',
    owner: 'Admissions',
    department: 'Admissions',
    type: 'PDF',
    tags: ['duplicate', 'notice'],
    previewLabel: 'Potential duplicate content',
    description: 'A second copy of a notice packet already present in the library.',
    size: '920 KB',
    folder: 'Quarantine',
    ocrStatus: 'Needs Review',
    ocrText: 'Fingerprint overlaps with an existing approved notice packet.',
    flaggedDate: 'Jul 13, 2026',
    riskLevel: 'Medium',
    status: 'Duplicate',
    source: 'Admissions Portal',
    versions: ['v1 • Duplicate detection flagged'],
    metadata: [{ label: 'Risk', value: 'Medium' }, { label: 'Reason', value: 'Duplicate content' }, { label: 'Flagged', value: 'Jul 13, 2026' }],
  },
]

const filterGroups: FilterOption[] = [
  { key: 'fileType', title: 'File Type', values: ['PDF', 'ZIP', 'DOCX', 'PNG'] },
]

export default function SpamFiles() {
  return (
    <LibraryModule
      eyebrow="Security Review"
      title="Spam"
      subtitle="Inspect flagged uploads, suspicious archives, and duplicate notices before they affect the document library."
      files={spamFiles}
      filterGroups={filterGroups}
      stats={[{ label: 'Flagged Files', value: '9' }, { label: 'High Risk', value: '3' }, { label: 'Review Queue', value: '2' }]}
      emptyTitle="No flagged files"
      emptyDescription="When suspicious uploads are detected, they will appear here with risk context and review actions."
    />
  )
}
