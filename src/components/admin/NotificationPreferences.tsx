import { motion } from 'framer-motion'

const preferences = [
  { label: 'Email Notifications', description: 'Receive important product updates', enabled: true },
  { label: 'OCR Completion Alerts', description: 'Notify when OCR jobs finish', enabled: true },
  { label: 'File Sharing Notifications', description: 'Alert for shared documents', enabled: false },
  { label: 'Approval Notifications', description: 'Stay updated on document approvals', enabled: true },
  { label: 'Security Alerts', description: 'High-priority protection notices', enabled: true },
]

export default function NotificationPreferences() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-[32px] border border-slate-200/80 bg-white/80 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl"
    >
      <div>
        <h3 className="text-xl font-semibold text-slate-900">Notification Preferences</h3>
        <p className="mt-1 text-sm text-slate-500">Choose how and when you receive updates.</p>
      </div>

      <div className="mt-6 space-y-3">
        {preferences.map((pref) => (
          <label key={pref.label} className="flex items-center justify-between rounded-[24px] border border-slate-200 bg-slate-50/70 px-4 py-3">
            <div>
              <p className="text-sm font-semibold text-slate-800">{pref.label}</p>
              <p className="mt-1 text-sm text-slate-500">{pref.description}</p>
            </div>
            <button type="button" aria-label={pref.label} className={`relative h-7 w-12 rounded-full transition ${pref.enabled ? 'bg-yellow-400' : 'bg-slate-300'}`}>
              <span className={`absolute top-1 h-5 w-5 rounded-full bg-white transition ${pref.enabled ? 'left-6' : 'left-1'}`} />
            </button>
          </label>
        ))}
      </div>
    </motion.section>
  )
}
