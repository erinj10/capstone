import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { useMemo, useState } from 'react'
import AdminLayout from '../../layouts/AdminLayout'
import StoragePreviewDrawer from '../../components/storage/StoragePreviewDrawer'
import StorageSearch from '../../components/storage/StorageSearch'
import StorageTable from '../../components/storage/StorageTable'
import StorageToolbar from '../../components/storage/StorageToolbar'
import StorageUsageCard from '../../components/storage/StorageUsageCard'
import { storageFiles, storageSummary } from '../../mock/storageData'

export default function StoragePage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [sortValue, setSortValue] = useState('recent')
  const [selectedFile, setSelectedFile] = useState<typeof storageFiles[number] | null>(null)

  const visibleFiles = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()
    let nextFiles = [...storageFiles]

    if (query) {
      nextFiles = nextFiles.filter((file) => [file.name, file.type, file.owner].join(' ').toLowerCase().includes(query))
    }

    switch (sortValue) {
      case 'largest':
        return nextFiles.sort((a, b) => b.sizeGB - a.sizeGB)
      case 'smallest':
        return nextFiles.sort((a, b) => a.sizeGB - b.sizeGB)
      case 'name-az':
        return nextFiles.sort((a, b) => a.name.localeCompare(b.name))
      case 'name-za':
        return nextFiles.sort((a, b) => b.name.localeCompare(a.name))
      case 'oldest':
        return nextFiles.sort((a, b) => a.uploadedAt.localeCompare(b.uploadedAt))
      case 'recent':
      default:
        return nextFiles.sort((a, b) => b.modifiedAt.localeCompare(a.modifiedAt))
    }
  }, [searchTerm, sortValue])

  return (
    <AdminLayout>
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
        <div className="flex flex-col gap-4 rounded-[28px] border border-slate-200/80 bg-white/80 p-4 shadow-[0_24px_80px_-20px_rgba(15,23,42,0.16)] backdrop-blur dark:border-slate-700 dark:bg-slate-900/85 dark:shadow-slate-950/40 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              <span>Dashboard</span>
              <ChevronRight className="h-4 w-4" />
              <span>Storage</span>
            </div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Admin Storage</h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">A lightweight admin view for institutional files, archives, and shared documents.</p>
          </div>
        </div>

        <StorageUsageCard used={storageSummary.usedGB} capacity={storageSummary.capacityGB} lastUpdated={storageSummary.lastUpdated} />

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_220px]">
          <StorageSearch value={searchTerm} onChange={setSearchTerm} />
          <div className="rounded-[24px] border border-slate-200 bg-white/80 p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900/80">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Files shown</p>
            <p className="mt-2 text-3xl font-semibold text-slate-900 dark:text-slate-100">{visibleFiles.length}</p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Items match your current view</p>
          </div>
        </div>

        <StorageToolbar sortValue={sortValue} onSortChange={setSortValue} />

        {visibleFiles.length === 0 ? (
          <div className="rounded-[28px] border border-dashed border-slate-300 bg-white/70 p-10 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900/70">
            <p className="text-lg font-semibold text-slate-900 dark:text-slate-100">No matching files found</p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Try another keyword or switch the sort order to browse the storage view.</p>
          </div>
        ) : (
          <StorageTable files={visibleFiles} onViewFile={setSelectedFile} />
        )}
      </motion.div>
      <StoragePreviewDrawer file={selectedFile} onClose={() => setSelectedFile(null)} />
    </AdminLayout>
  )
}
