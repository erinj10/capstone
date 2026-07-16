import { motion } from 'framer-motion'
import { Eye, EyeOff, LockKeyhole } from 'lucide-react'
import { useState } from 'react'

export default function ChangePasswordCard() {
  const [showCurrent, setShowCurrent] = useState(false)
  const [showNew, setShowNew] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-[32px] border border-slate-200/80 bg-white/80 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl"
    >
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-yellow-400/15 p-2 text-yellow-600">
          <LockKeyhole className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-slate-900">Change Password</h3>
          <p className="mt-1 text-sm text-slate-500">Update your credentials securely.</p>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        <label className="block text-sm font-medium text-slate-700">
          <span className="mb-2 block">Current Password</span>
          <div className="flex items-center rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
            <input type={showCurrent ? 'text' : 'password'} className="w-full bg-transparent outline-none" />
            <button type="button" aria-label="Toggle current password visibility" onClick={() => setShowCurrent((value) => !value)}>
              {showCurrent ? <EyeOff className="h-4 w-4 text-slate-500" /> : <Eye className="h-4 w-4 text-slate-500" />}
            </button>
          </div>
        </label>
        <label className="block text-sm font-medium text-slate-700">
          <span className="mb-2 block">New Password</span>
          <div className="flex items-center rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
            <input type={showNew ? 'text' : 'password'} className="w-full bg-transparent outline-none" />
            <button type="button" aria-label="Toggle new password visibility" onClick={() => setShowNew((value) => !value)}>
              {showNew ? <EyeOff className="h-4 w-4 text-slate-500" /> : <Eye className="h-4 w-4 text-slate-500" />}
            </button>
          </div>
        </label>
        <label className="block text-sm font-medium text-slate-700">
          <span className="mb-2 block">Confirm Password</span>
          <div className="flex items-center rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
            <input type={showConfirm ? 'text' : 'password'} className="w-full bg-transparent outline-none" />
            <button type="button" aria-label="Toggle confirm password visibility" onClick={() => setShowConfirm((value) => !value)}>
              {showConfirm ? <EyeOff className="h-4 w-4 text-slate-500" /> : <Eye className="h-4 w-4 text-slate-500" />}
            </button>
          </div>
        </label>
      </div>

      <div className="mt-4 rounded-2xl border border-yellow-200 bg-yellow-50/70 p-3 text-sm text-slate-700">
        Password strength: <span className="font-semibold text-yellow-700">Strong</span>
      </div>
    </motion.section>
  )
}
