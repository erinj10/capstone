import AdminLayout from '../../../layouts/AdminLayout'
import UploadAndScanCenter from '../../../modules/ocr/UploadAndScanCenter'

export default function OCRUploadPage() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <UploadAndScanCenter />
      </div>
    </AdminLayout>
  )
}
