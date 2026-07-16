import AdminLayout from '../../../layouts/AdminLayout'
import OCRQueue from '../../../modules/ocr/OCRQueue'
import OCRViewer from '../../../modules/ocr/OCRViewer'
import { useMemo, useState } from 'react'

const queueItems = [
  {
    id: 1,
    name: 'Memo-041.pdf',
    date: '2026-07-15',
    status: 'Processing' as const,
    progress: 68,
    eta: '1 min',
    user: 'A. Santos',
    previewText: 'The memorandum outlines the department’s digital filing workflow and approval sequence.',
    keywords: ['memo', 'approval', 'workflow'],
    accuracy: 97.8,
    department: 'Registrar Office',
  },
  {
    id: 2,
    name: 'Policy-17.docx',
    date: '2026-07-15',
    status: 'Waiting' as const,
    progress: 18,
    eta: '4 min',
    user: 'L. Ramos',
    previewText: 'The policy review draft contains the latest academic guidance and compliance language for student services.',
    keywords: ['policy', 'review', 'academic'],
    accuracy: 95.4,
    department: 'Academic Affairs',
  },
  {
    id: 3,
    name: 'Minutes-09.png',
    date: '2026-07-14',
    status: 'Completed' as const,
    progress: 100,
    eta: 'Done',
    user: 'R. Cruz',
    previewText: 'Meeting minutes captured from the latest board review and distributed to department leads for follow-up.',
    keywords: ['minutes', 'meeting', 'board'],
    accuracy: 98.1,
    department: 'Administration',
  },
]

export default function OCRQueuePage() {
  const [selectedItemId, setSelectedItemId] = useState(queueItems[0].id)

  const selectedDocument = useMemo(() => queueItems.find((item) => item.id === selectedItemId) ?? queueItems[0] ?? null, [selectedItemId])

  return (
    <AdminLayout>
      <div className="space-y-6">
        <OCRQueue queueItems={queueItems} selectedItemId={selectedItemId} onSelectItem={setSelectedItemId} />
        <OCRViewer document={selectedDocument} />
      </div>
    </AdminLayout>
  )
}
