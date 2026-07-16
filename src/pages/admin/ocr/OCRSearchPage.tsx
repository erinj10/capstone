import { useMemo, useState } from 'react'
import AdminLayout from '../../../layouts/AdminLayout'
import OCRSearch from '../../../modules/ocr/OCRSearch'

const documents = [
  {
    id: 1,
    name: 'Memo-041.pdf',
    department: 'Registrar Office',
    accuracy: 97.8,
    keywords: ['memo', 'approval', 'workflow'],
  },
  {
    id: 2,
    name: 'Policy-17.docx',
    department: 'Academic Affairs',
    accuracy: 95.4,
    keywords: ['policy', 'review', 'academic'],
  },
  {
    id: 3,
    name: 'Minutes-09.png',
    department: 'Administration',
    accuracy: 98.1,
    keywords: ['minutes', 'meeting', 'board'],
  },
]

export default function OCRSearchPage() {
  const [query, setQuery] = useState('')

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    if (!normalized) return documents.slice(0, 2)

    return documents.filter((item) => {
      const haystack = [item.name, item.department, ...item.keywords].join(' ').toLowerCase()
      return haystack.includes(normalized)
    })
  }, [query])

  return (
    <AdminLayout>
      <OCRSearch query={query} onQueryChange={setQuery} results={results} />
    </AdminLayout>
  )
}
