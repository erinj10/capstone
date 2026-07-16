import { useState } from 'react'
import { motion } from 'framer-motion'
import { Download, Mail, PencilLine, Save, ShieldCheck, X } from 'lucide-react'
import ProfileAvatar from '../../components/profile/ProfileAvatar'

const initialProfile = {
  name: 'Dr. Maria Santos',
  email: 'maria.santos@tip.edu.ph',
  contactNumber: '+63 2 8911 0964',
  institution: 'Technological Institute of the Philippines – Quezon City',
  role: 'Super Administrator',
  status: 'Active',
  lastLogin: 'Today • 08:42 AM',
  memberSince: 'January 2018',
  avatar: '/src/assets/images/illustrations/portrait-placeholder.png',
}

export default function ProfileOverview() {
  const [profileData, setProfileData] = useState(initialProfile)
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [draftProfile, setDraftProfile] = useState(initialProfile)

  const openEditModal = () => {
    setDraftProfile(profileData)
    setIsEditOpen(true)
  }

  const closeEditModal = () => setIsEditOpen(false)

  const saveProfile = (event: React.FormEvent) => {
    event.preventDefault()
    setProfileData(draftProfile)
    setIsEditOpen(false)
  }

  return (
    <>
    <motion.section initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden rounded-[32px] border border-slate-200/80 bg-white/70 p-5 shadow-[0_30px_90px_-30px_rgba(15,23,42,0.24)] backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-900/70">
      <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <ProfileAvatar name={profileData.name} role={profileData.role} image={profileData.avatar} />
          <div className="space-y-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100 sm:text-3xl">{profileData.name}</h1>
                <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-amber-700">Super Admin</span>
              </div>
              <p className="mt-2 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-200"><Mail size={15} /> {profileData.email}</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">{profileData.contactNumber}</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">{profileData.institution}</p>
            </div>
            <div className="flex flex-wrap gap-2 text-sm">
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-semibold text-emerald-700">{profileData.status}</span>
              <span className="rounded-full border border-slate-200 bg-white/80 px-3 py-1 text-slate-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100">Last login {profileData.lastLogin}</span>
              <span className="rounded-full border border-slate-200 bg-white/80 px-3 py-1 text-slate-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100">Member since {profileData.memberSince}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={openEditModal} className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white/80 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100">
            <PencilLine size={16} className="text-amber-500" /> Edit Profile
          </button>
          <button type="button" className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-500 px-4 py-2.5 text-sm font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:shadow-lg dark:text-slate-950">
            <Download size={16} /> Export Profile
          </button>
        </div>
      </div>


      <div className="mt-5 flex flex-wrap items-center gap-2 rounded-[24px] border border-amber-200/70 bg-gradient-to-r from-amber-50 to-yellow-50 px-4 py-3 text-sm text-slate-700 dark:border-amber-400/20 dark:from-amber-400/10 dark:to-slate-900/40 dark:text-slate-100">
        <ShieldCheck size={16} className="text-amber-600" /> Institutional oversight is fully aligned with the latest security and governance policies.
      </div>
    </motion.section>

    {isEditOpen && (
      <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm" onClick={closeEditModal}>
        <motion.div initial={{ opacity: 0, y: 16, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.2 }} className="w-full max-w-2xl rounded-[32px] border border-slate-200/80 bg-white p-6 shadow-[0_30px_90px_-20px_rgba(15,23,42,0.35)] dark:border-slate-700/70 dark:bg-slate-900" onClick={(event) => event.stopPropagation()}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-600">Profile editor</p>
              <h2 className="mt-1 text-2xl font-semibold text-slate-900 dark:text-slate-100">Edit profile details</h2>
            </div>
            <button type="button" onClick={closeEditModal} className="rounded-full border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">
              <X size={18} />
            </button>
          </div>

          <form onSubmit={saveProfile} className="mt-6 space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                <span>Full name</span>
                <input value={draftProfile.name} onChange={(event) => setDraftProfile((current) => ({ ...current, name: event.target.value }))} className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100" />
              </label>
              <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                <span>Email</span>
                <input value={draftProfile.email} onChange={(event) => setDraftProfile((current) => ({ ...current, email: event.target.value }))} className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100" />
              </label>
              <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                <span>Contact Number</span>
                <input value={draftProfile.contactNumber} onChange={(event) => setDraftProfile((current) => ({ ...current, contactNumber: event.target.value }))} className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100" />
              </label>
              <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200 md:col-span-2">
                <span>Institution</span>
                <input value={draftProfile.institution} onChange={(event) => setDraftProfile((current) => ({ ...current, institution: event.target.value }))} className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100" />
              </label>
              <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                <span>Role</span>
                <input value={draftProfile.role} onChange={(event) => setDraftProfile((current) => ({ ...current, role: event.target.value }))} className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100" />
              </label>
              <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                <span>Status</span>
                <input value={draftProfile.status} onChange={(event) => setDraftProfile((current) => ({ ...current, status: event.target.value }))} className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100" />
              </label>
            </div>

            <div className="flex flex-wrap justify-end gap-3 border-t border-slate-200/70 pt-4 dark:border-slate-700/70">
              <button type="button" onClick={closeEditModal} className="rounded-2xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800">Cancel</button>
              <button type="submit" className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-500 px-4 py-2.5 text-sm font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:shadow-lg">
                <Save size={16} /> Save changes
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    )}
    </>
  )
}
