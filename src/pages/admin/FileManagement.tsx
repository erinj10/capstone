import { motion } from 'framer-motion'
import { ChevronRight, Folder, FolderOpen, MoreVertical, Plus, Sparkles, Upload } from 'lucide-react'
import { useState } from 'react'
import AdminLayout from '../../layouts/AdminLayout.tsx'
import BulkActions from '../../modules/files/BulkActions.tsx'
import EmptyState from '../../components/files/EmptyState.tsx'
import FileExplorer from '../../modules/files/FileExplorer.tsx'
import FilePreviewDrawer from '../../modules/files/FilePreviewDrawer.tsx'
import FolderExplorer from '../../modules/files/FolderExplorer.tsx'
import Pagination from '../../modules/files/Pagination.tsx'
import SearchToolbar from '../../modules/files/SearchToolbar.tsx'
import StorageSummary from '../../components/files/StorageSummary.tsx'
import UploadCenter from '../../modules/files/UploadCenter.tsx'
import UploadDialog from '../../components/files/UploadDialog.tsx'
import DeleteDialog from '../../components/files/DeleteDialog.tsx'
import type { FileItem, FolderItem, UploadItem } from '../../types/fileManagement.ts'

const mockFolders: FolderItem[] = [
  { id: 1, name: 'Admissions', fileCount: 12, modifiedAt: 'Today', owner: 'Maria Santos', department: 'Registrar', favorite: true, shared: false },
  { id: 2, name: 'Finance Reports', fileCount: 45, modifiedAt: 'Yesterday', owner: 'Juan Dela Cruz', department: 'Finance', favorite: false, shared: true },
  { id: 3, name: 'HR Records', fileCount: 28, modifiedAt: '2 days ago', owner: 'Ana Garcia', department: 'HR', favorite: false, shared: false },
]

const mockFiles: FileItem[] = [
  { id: 1, name: 'Q2 Budget Report.pdf', type: 'PDF', size: '2.4 MB', owner: 'Maria Santos', department: 'Finance', uploadedAt: '2 hours ago', modifiedAt: 'Today', version: 'v3', ocrStatus: 'Processed', tags: ['budget', '2024'], favorite: false, shared: true, archived: false, previewText: 'Q2 2024 Budget Analysis - Financial performance exceeds targets by 8%...' },
  { id: 2, name: 'Student Enrollment Data.xlsx', type: 'Excel', size: '5.1 MB', owner: 'Alicia Dela Cruz', department: 'Registrar', uploadedAt: '1 day ago', modifiedAt: 'Yesterday', version: 'v2', ocrStatus: 'Pending', tags: ['enrollment', 'students'], favorite: true, shared: false, archived: false, previewText: 'Enrollment spreadsheet with student details and course registrations...' },
  { id: 3, name: 'Policy Manual 2024.docx', type: 'Word', size: '3.2 MB', owner: 'Dr. Reyes', department: 'Administration', uploadedAt: '3 days ago', modifiedAt: '3 days ago', version: 'v5', ocrStatus: 'Processed', tags: ['policies', 'manual'], favorite: false, shared: true, archived: false, previewText: 'Comprehensive institutional policies covering operations and procedures...' },
  { id: 4, name: 'Department Minutes.pdf', type: 'PDF', size: '1.8 MB', owner: 'Juan Dela Cruz', department: 'Academic Affairs', uploadedAt: '1 week ago', modifiedAt: '1 week ago', version: 'v1', ocrStatus: 'Processed', tags: ['meetings', 'minutes'], favorite: false, shared: false, archived: false, previewText: 'Meeting minutes from department chair session discussing curriculum updates...' },
  { id: 5, name: 'Faculty Roster.pdf', type: 'PDF', size: '0.9 MB', owner: 'Maria Santos', department: 'HR', uploadedAt: '2 weeks ago', modifiedAt: '2 weeks ago', version: 'v2', ocrStatus: 'Processed', tags: ['faculty', 'roster'], favorite: false, shared: true, archived: false, previewText: 'Complete list of faculty members with qualifications and assignments...' },
  { id: 6, name: 'Facilities Report.pdf', type: 'PDF', size: '4.3 MB', owner: 'Pedro Gonzales', department: 'Operations', uploadedAt: '3 days ago', modifiedAt: '3 days ago', version: 'v1', ocrStatus: 'Pending', tags: ['facilities', 'maintenance'], favorite: false, shared: false, archived: false, previewText: 'Comprehensive facilities maintenance and infrastructure status report...' },
]

export default function FileManagement() {
  const [selectedFile, setSelectedFile] = useState<FileItem | null>(null)
  const [selectedFiles, setSelectedFiles] = useState<number[]>([])
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'table'>('grid')
  const [uploads, setUploads] = useState<UploadItem[]>([
    { id: 1, name: 'Annual Report 2024.pdf', progress: 65, status: 'uploading' },
    { id: 2, name: 'Memo from Director.docx', progress: 100, status: 'complete' },
  ])
  const [showUploadDialog, setShowUploadDialog] = useState(false)
  const [showNewMenu, setShowNewMenu] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<{ id: number; name: string } | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(20)

  const handleRemoveUpload = (id: number) => {
    setUploads(uploads.filter((u) => u.id !== id))
  }

  const handleUploadFiles = (files: File[]) => {
    const newUploads = files.map((file, idx) => ({
      id: Math.max(...uploads.map((u) => u.id), 0) + idx + 1,
      name: file.name,
      progress: Math.random() * 60,
      status: 'uploading' as const,
    }))
    setUploads([...uploads, ...newUploads])
  }

  const totalPages = Math.ceil(mockFiles.length / itemsPerPage)

  return (
    <AdminLayout>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-2">
              <span>Dashboard</span>
              <ChevronRight className="h-4 w-4" />
              <span>File Management</span>
            </div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">File Management</h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Last sync: 2 minutes ago • 2,184 files • 84.2 GB used</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <div className="relative">
              <button
                onClick={() => setShowNewMenu((value) => !value)}
                className="flex items-center gap-2 rounded-full bg-yellow-400 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-yellow-500"
              >
                <Plus className="h-4 w-4" />
                New
              </button>

              {showNewMenu && (
                <div className="absolute right-0 z-20 mt-2 w-52 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-700 dark:bg-slate-800">
                  <button
                    type="button"
                    onClick={() => {
                      setShowNewMenu(false)
                      setShowUploadDialog(true)
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm text-slate-700 transition hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-700"
                  >
                    <Upload className="h-4 w-4" />
                    File Upload
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowNewMenu(false)
                      setShowUploadDialog(true)
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm text-slate-700 transition hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-700"
                  >
                    <FolderOpen className="h-4 w-4" />
                    Folder Upload
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowNewMenu(false)
                      setShowUploadDialog(true)
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm text-slate-700 transition hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-700"
                  >
                    <Folder className="h-4 w-4" />
                    New Folder
                  </button>
                </div>
              )}
            </div>
            <button className="flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700">
              <Sparkles className="h-4 w-4" />
              OCR Scan
            </button>
            <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full border border-slate-200 dark:border-slate-700">
              <MoreVertical className="h-4 w-4 text-slate-600 dark:text-slate-400" />
            </button>
          </div>
        </div>

        {/* Storage Summary */}
        <StorageSummary />

        {/* Search Toolbar */}
        <SearchToolbar onSearchChange={() => {}} onViewChange={setViewMode} currentView={viewMode} />

        {/* Upload Center */}
        {uploads.length > 0 && <UploadCenter uploads={uploads} onRemove={handleRemoveUpload} />}

        {/* Content */}
        {mockFiles.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="space-y-6">
            <FolderExplorer folders={mockFolders} />
            <FileExplorer files={mockFiles} viewMode={viewMode} onFileSelect={setSelectedFile} />
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={mockFiles.length}
              itemsPerPage={itemsPerPage}
              onPageChange={setCurrentPage}
              onItemsPerPageChange={setItemsPerPage}
            />
          </div>
        )}

        {/* File Preview Drawer */}
        <FilePreviewDrawer file={selectedFile} onClose={() => setSelectedFile(null)} />

        {/* Bulk Actions */}
        {selectedFiles.length > 0 && (
          <BulkActions
            selectedCount={selectedFiles.length}
            onClose={() => setSelectedFiles([])}
            onDownload={() => {}}
            onShare={() => {}}
            onMove={() => {}}
            onArchive={() => {}}
            onDelete={() => setDeleteTarget({ id: 0, name: `${selectedFiles.length} items` })}
            onOCR={() => {}}
            onAddTags={() => {}}
          />
        )}

        {/* Dialogs */}
        <UploadDialog isOpen={showUploadDialog} onClose={() => setShowUploadDialog(false)} onUpload={handleUploadFiles} />
        <DeleteDialog
          isOpen={!!deleteTarget}
          itemName={deleteTarget?.name || ''}
          onClose={() => setDeleteTarget(null)}
          onConfirm={() => {
            setDeleteTarget(null)
            setSelectedFiles([])
          }}
        />
      </motion.div>
    </AdminLayout>
  )
}
