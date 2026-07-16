import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AdminLayout from '../../layouts/AdminLayout'
import OCRDashboard from '../../modules/ocr/OCRDashboard'

export default function OCRCenter() {
  const navigate = useNavigate()
  const [uploadMessage, setUploadMessage] = useState('')

  const handleQuickAction = (action: string) => {
    if (action === 'upload' || action === 'scan') {
      setUploadMessage(action === 'upload' ? 'Upload area is ready. Drop files to queue them for OCR.' : 'Scanner workspace is ready. Start scanning to begin a new intake.')
      navigate('/ocr-center/upload')
      return
    }

    if (action === 'batch') {
      navigate('/ocr-center/queue')
      return
    }

    if (action === 'search') {
      navigate('/ocr-center/search')
      return
    }

    if (action === 'history') {
      navigate('/ocr-center/history')
    }
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <OCRDashboard onAction={handleQuickAction} hasDocuments={true} documentsCount={5} uploadMessage={uploadMessage} />
      </div>
    </AdminLayout>
  )
}
