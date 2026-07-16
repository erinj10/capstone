import { motion } from 'framer-motion'
import { Copy, Download, FileText, RotateCw, Search, ZoomIn } from 'lucide-react'
import OCRConfidenceBadge from '../../components/ocr/OCRConfidenceBadge'

interface OCRViewerProps {
  document: {
    id: number
    name: string
    date: string
    status: 'Processing' | 'Waiting' | 'Completed' | 'Failed'
    progress: number
    eta: string
    user: string
    previewText: string
    keywords: string[]
    accuracy: number
    department: string
  } | null
}

export default function OCRViewer({ document }: OCRViewerProps) {
  const handleCopyText = () => {
    if (!document) return
    navigator.clipboard?.writeText(document.previewText)
  }

  return (
    <div className="rounded-[28px] border border-yellow-500/20 bg-white/90 p-5 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">OCR document viewer</h3>
          <p className="mt-1 text-sm text-slate-500">Preview the selected document and its extracted OCR text.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700">Zoom</button>
          <button type="button" className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700">Rotate</button>
          <button type="button" className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700">Download</button>
        </div>
      </div>

      <div className="mt-5 grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
              <FileText className="h-4 w-4 text-yellow-600" />
              {document ? document.name : 'Select a document'}
            </div>
            <div className="flex gap-2">
              <button type="button" className="rounded-full border border-slate-200 bg-white p-2 text-slate-600"><ZoomIn className="h-4 w-4" /></button>
              <button type="button" className="rounded-full border border-slate-200 bg-white p-2 text-slate-600"><RotateCw className="h-4 w-4" /></button>
            </div>
          </div>
          <div className="mt-4 rounded-[22px] border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-600">
            <p className="font-semibold text-slate-900">{document ? 'OCR preview ready' : 'No document selected'}</p>
            <p className="mt-2">{document ? `Department: ${document.department} • ${document.progress}% processed` : 'Pick a document in the queue to review its OCR content.'}</p>
          </div>
        </div>

        <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-sm font-semibold text-slate-900">Extracted text</p>
              <p className="text-xs text-slate-500">Live OCR output for the selected document</p>
            </div>
            {document ? <OCRConfidenceBadge confidence={document.accuracy} /> : null}
          </div>
          <div className="mt-4 rounded-[22px] border border-slate-200 bg-white p-4">
            <div className="flex flex-wrap gap-2">
              {document?.keywords.map((keyword) => (
                <span key={keyword} className="rounded-full bg-yellow-400/15 px-2.5 py-1 text-xs font-semibold text-yellow-700">{keyword}</span>
              ))}
            </div>
            <div className="mt-4 space-y-3">
              {document ? (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-2xl border border-slate-200 bg-slate-50 p-3 text-sm leading-7 text-slate-700">{document.previewText}</motion.p>
              ) : (
                <p className="rounded-2xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-600">Select a queue item to show the extracted text.</p>
              )}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700"><Search className="mr-2 inline h-4 w-4" />Search inside document</button>
            <button type="button" onClick={handleCopyText} className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700"><Copy className="mr-2 inline h-4 w-4" />Copy text</button>
            <button type="button" className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700"><Download className="mr-2 inline h-4 w-4" />Download</button>
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-3 rounded-[22px] border border-slate-200 bg-slate-50 p-3 text-sm text-slate-600">
        <span><strong>OCR Accuracy:</strong> {document ? `${document.accuracy}%` : '—'}</span>
        <span><strong>Language:</strong> English</span>
        <span><strong>OCR Engine:</strong> Live mock engine</span>
        <span><strong>Date:</strong> {document ? document.date : '—'}</span>
        <span><strong>Pages:</strong> 4</span>
        <span><strong>Tags:</strong> {document ? document.keywords.join(', ') : '—'}</span>
      </div>
    </div>
  )
}
