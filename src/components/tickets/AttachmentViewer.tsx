import { Download, FileText, ImageIcon, Paperclip } from 'lucide-react'

interface AttachmentViewerProps {
  attachments: Array<{ id: string; name: string; type: 'pdf' | 'image' | 'document'; size: string }>
}

export default function AttachmentViewer({ attachments }: AttachmentViewerProps) {
  return (
    <div className="rounded-[22px] border border-slate-800 bg-slate-900/80 p-3">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-100">
        <Paperclip className="h-4 w-4 text-amber-400" /> Attachments
      </div>
      <div className="mt-3 space-y-2">
        {attachments.length > 0 ? attachments.map((attachment) => (
          <div key={attachment.id} className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-950/80 px-3 py-3 text-sm text-slate-400">
            <div className="flex items-center gap-2">
              {attachment.type === 'image' ? <ImageIcon className="h-4 w-4 text-slate-400" /> : <FileText className="h-4 w-4 text-slate-400" />}
              <div>
                <p className="font-medium text-slate-100">{attachment.name}</p>
                <p className="text-xs text-slate-500">{attachment.size}</p>
              </div>
            </div>
            <button type="button" className="rounded-full border border-slate-700 bg-slate-900/70 p-2 text-slate-300 hover:bg-slate-800">
              <Download className="h-4 w-4" />
            </button>
          </div>
        )) : <p className="text-sm text-slate-500">No attachments have been uploaded for this ticket yet.</p>}
      </div>
    </div>
  )
}
