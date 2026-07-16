import { useState } from 'react'
import { Camera, FileCheck2, Layers3, Settings2, Sparkles } from 'lucide-react'
import OCRUploadZone from '../../components/ocr/OCRUploadZone'
import OCRTimeline from '../../components/ocr/OCRTimeline'

const devices = [
  { name: 'Epson Scanner', status: 'Ready', resolution: '600 DPI', lastUsed: '2h ago' },
  { name: 'Canon Scanner', status: 'Idle', resolution: '300 DPI', lastUsed: 'Yesterday' },
  { name: 'Brother Scanner', status: 'Ready', resolution: '600 DPI', lastUsed: 'Today' },
]

const enhancementToggles = ['Auto Crop', 'Auto Rotate', 'Deskew', 'Noise Removal', 'Contrast Enhancement', 'Blank Page Removal']

interface UploadAndScanCenterProps {
  onUploadFiles?: (files: File[]) => void
  uploadMessage?: string
}

export default function UploadAndScanCenter({ onUploadFiles, uploadMessage }: UploadAndScanCenterProps) {
  const [scannerState, setScannerState] = useState<'Ready' | 'Scanning' | 'Paused'>('Ready')

  return (
    <div className="space-y-6">
      <section className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-[28px] border border-yellow-500/20 bg-white/90 p-5 shadow-[0_20px_50px_rgba(15,23,42,0.08)] dark:border-slate-800 dark:bg-slate-950/95">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Upload existing files</h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Drag, browse, and queue documents for future OCR processing</p>
            </div>
            <div className="rounded-full bg-yellow-400/15 p-2 text-yellow-600"><FileCheck2 className="h-4 w-4" /></div>
          </div>
          <div className="mt-4">
            <OCRUploadZone onFilesAdded={onUploadFiles} />
          </div>
          {uploadMessage ? <p className="mt-3 text-sm font-medium text-emerald-600">{uploadMessage}</p> : null}
          <div className="mt-4 flex flex-wrap gap-2">
            {['Multi-file Upload', 'Pause', 'Resume', 'Retry', 'Cancel'].map((label) => (
              <span key={label} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">{label}</span>
            ))}
          </div>
        </div>

        <div className="rounded-[28px] border border-yellow-500/20 bg-slate-950 p-5 text-slate-100 shadow-[0_20px_50px_rgba(15,23,42,0.14)]">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">Hardcopy scanner</h3>
              <p className="mt-1 text-sm text-slate-300">Simulated scanning experience for physical document digitization</p>
            </div>
            <div className="rounded-full bg-yellow-400/15 p-2 text-yellow-300"><Camera className="h-4 w-4" /></div>
          </div>

          <div className="mt-4 rounded-[24px] border border-white/10 bg-slate-100/90 p-4 dark:bg-slate-900/70 dark:border-slate-700">
            <div className="flex items-center justify-between text-sm text-slate-700 dark:text-slate-300">
              <span>Scanner status: {scannerState}</span>
              <span>Current page: 1 / 4</span>
            </div>
            <div className="mt-4 overflow-hidden rounded-[22px] border border-white/10 bg-[radial-gradient(circle_at_center,_rgba(250,204,21,0.18),_transparent_55%)] p-6 dark:bg-slate-900/60 dark:border-slate-700">
              <div className="relative flex min-h-[220px] items-center justify-center rounded-[20px] border border-dashed border-white/20 bg-black/20">
                <div className="absolute inset-x-8 top-8 h-1 rounded-full bg-yellow-300/80 shadow-[0_0_24px_rgba(250,204,21,0.8)]" />
                <div className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-slate-200">Live scanner preview</div>
              </div>
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-slate-100/90 p-3 dark:bg-slate-900/70 dark:border-slate-700">
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Resolution</p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">300 DPI</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-100/90 p-3 dark:bg-slate-900/70 dark:border-slate-700">
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Output format</p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Searchable PDF</p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-[28px] border border-yellow-500/20 bg-white/90 p-6 shadow-[0_20px_50px_rgba(15,23,42,0.08)] dark:border-slate-800 dark:bg-slate-950/95">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Scanner controls</h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Mock controls for future device integration.</p>
            </div>
            <div className="rounded-full bg-yellow-400/15 p-2 text-yellow-600"><Settings2 className="h-4 w-4" /></div>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {[
              { label: 'Start Scan', state: 'Scanning' as const },
              { label: 'Pause', state: 'Paused' as const },
              { label: 'Stop', state: 'Ready' as const },
            ].map((action) => (
              <button key={action.label} onClick={() => setScannerState(action.state)} type="button" className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">{action.label}</button>
            ))}
          </div>
          <div className="mt-5 grid gap-2 sm:grid-cols-3">
            {['150 DPI', '300 DPI', '600 DPI'].map((dpi) => (
              <span key={dpi} className="rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm font-semibold text-slate-700">{dpi}</span>
            ))}
          </div>
        </div>

        <div className="rounded-[28px] border border-yellow-500/20 bg-white/90 p-6 shadow-[0_20px_50px_rgba(15,23,42,0.08)] dark:border-slate-800 dark:bg-slate-950/95">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Image enhancement</h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Pre-processing toggles for future scanned documents.</p>
            </div>
            <div className="rounded-full bg-yellow-400/15 p-2 text-yellow-600"><Sparkles className="h-4 w-4" /></div>
          </div>
          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            {enhancementToggles.map((toggle) => (
              <label key={toggle} className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-700">
                <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-yellow-500 focus:ring-yellow-400" defaultChecked={toggle === 'Auto Crop' || toggle === 'Auto Rotate'} />
                <span>{toggle}</span>
              </label>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[28px] border border-yellow-500/20 bg-white/90 p-5 shadow-[0_20px_50px_rgba(15,23,42,0.08)] dark:border-slate-800 dark:bg-slate-950/95">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Supported scanner devices</h3>
          <div className="mt-4 space-y-3">
            {devices.map((device) => (
              <div key={device.name} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3">
                <div>
                  <p className="text-sm font-semibold text-slate-900">{device.name}</p>
                  <p className="text-xs text-slate-500">{device.resolution} • Last used {device.lastUsed}</p>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">{device.status}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[28px] border border-yellow-500/20 bg-white/90 p-5 shadow-[0_20px_50px_rgba(15,23,42,0.08)] dark:border-slate-800 dark:bg-slate-950/95">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">OCR workflow visualization</h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">A guided placeholder for OCR automation steps</p>
            </div>
            <div className="rounded-full bg-yellow-400/15 p-2 text-yellow-600"><Layers3 className="h-4 w-4" /></div>
          </div>
          <div className="mt-5">
            <OCRTimeline items={[
              { title: 'Hardcopy document', detail: 'Paper input staged for capture' },
              { title: 'Image enhancement', detail: 'Deskewing and lighting improvement' },
              { title: 'OCR recognition', detail: 'Text extraction pipeline' },
              { title: 'Metadata generation', detail: 'Document classification placeholder' },
              { title: 'Searchable digital document', detail: 'Ready for review and retrieval' },
            ]} />
          </div>
        </div>
      </section>
    </div>
  )
}
