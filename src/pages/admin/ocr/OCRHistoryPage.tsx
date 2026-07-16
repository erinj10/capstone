import { useState } from 'react'
import AdminLayout from '../../../layouts/AdminLayout'
import OCRHistory from '../../../modules/ocr/OCRHistory'

const initialHistoryItems = [
  { id: 101, queueItemId: 3, document: 'Minutes-09.png', user: 'R. Cruz', date: '2026-07-14', accuracy: '98.1%', status: 'Completed' as const },
  { id: 102, queueItemId: 1, document: 'Memo-041.pdf', user: 'A. Santos', date: '2026-07-15', accuracy: '97.8%', status: 'Completed' as const },
]

export default function OCRHistoryPage() {
  const [historyItems, setHistoryItems] = useState(initialHistoryItems)

  return (
    <AdminLayout>
      <OCRHistory
        historyItems={historyItems}
        onDeleteItem={(id) => setHistoryItems((prev) => prev.filter((item) => item.id !== id))}
        onPreviewItem={() => undefined}
      />
    </AdminLayout>
  )
}
