import { motion } from 'framer-motion'
import { useMemo } from 'react'
import AdminLayout from '../../layouts/AdminLayout.tsx'
import ActivitySummary from '../../components/admin/ActivitySummary.tsx'
import AppearanceSettings from '../../components/admin/AppearanceSettings.tsx'
import AvatarUploader from '../../components/admin/AvatarUploader.tsx'
import ChangePasswordCard from '../../components/admin/ChangePasswordCard.tsx'
import CollapsibleSection from '../../components/admin/CollapsibleSection.tsx'
import ContactInformation from '../../components/admin/ContactInformation.tsx'
import DepartmentInformation from '../../components/admin/DepartmentInformation.tsx'
import LoginHistory from '../../components/admin/LoginHistory.tsx'
import NotificationPreferences from '../../components/admin/NotificationPreferences.tsx'
import PersonalInformation from '../../components/admin/PersonalInformation.tsx'
import ProfileHeader from '../../components/admin/ProfileHeader.tsx'
import SaveChangesBar from '../../components/admin/SaveChangesBar.tsx'
import type { LoginEntry, ProfileFormValues, ProfileUser } from '../../types/profile.ts'
import logo from '../../assets/logos/logo.png'

const profileUser: ProfileUser = {
  fullName: 'Alicia Dela Cruz',
  position: 'Senior Administrative Officer',
  department: 'Registrar Office',
  employeeId: 'TIQ-2048',
  email: 'alicia.delacruz@tip.edu.ph',
  status: 'Active',
  officeLocation: 'Main Administration Building',
  birthdate: '1988-04-17',
  gender: 'Female',
  joinedAt: 'January 14, 2021',
  departmentHead: 'Dr. Maria Santos',
  role: 'Administrator',
  avatar: logo,
}

const profileFormValues: ProfileFormValues = {
  firstName: 'Alicia',
  middleName: 'R.',
  lastName: 'Dela Cruz',
  gender: 'Female',
  birthdate: '1988-04-17',
  position: 'Senior Administrative Officer',
  email: 'alicia.delacruz@tip.edu.ph',
  mobileNumber: '+63 917 123 4567',
  telephone: '+63 2 8370 1234',
}

const loginHistory: LoginEntry[] = [
  { date: '2026-07-14', time: '09:42', device: 'MacBook Pro', browser: 'Chrome', ip: '192.168.1.42', status: 'Success' },
  { date: '2026-07-13', time: '17:10', device: 'iPhone 15', browser: 'Safari', ip: '192.168.1.19', status: 'Success' },
  { date: '2026-07-12', time: '08:30', device: 'Windows 11', browser: 'Edge', ip: '192.168.1.88', status: 'Success' },
  { date: '2026-07-10', time: '13:15', device: 'Android', browser: 'Chrome', ip: '192.168.1.64', status: 'Failed' },
  { date: '2026-07-08', time: '06:55', device: 'MacBook Pro', browser: 'Chrome', ip: '192.168.1.42', status: 'Success' },
]

export default function Profile() {
  const formDefaults = useMemo(() => profileFormValues, [])

  return (
    <AdminLayout>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        <ProfileHeader user={profileUser} />

        <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-6">
            <AvatarUploader avatar={profileUser.avatar} name={profileUser.fullName} />
            <DepartmentInformation user={profileUser} />
          </div>

          <div className="space-y-6">
            <PersonalInformation defaultValues={formDefaults} />
            <ContactInformation defaultValues={formDefaults} />
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">
          <div className="space-y-6">
            <CollapsibleSection title="Activity Summary" subtitle="Overview of your recent activity" defaultOpen={false}>
              <ActivitySummary />
            </CollapsibleSection>
            <CollapsibleSection title="Login History" subtitle="Recent sign-in activity" defaultOpen={false}>
              <LoginHistory entries={loginHistory} />
            </CollapsibleSection>
          </div>

          <div className="space-y-6">
            <CollapsibleSection title="Notification Preferences" subtitle="Manage your alerts" defaultOpen={false}>
              <NotificationPreferences />
            </CollapsibleSection>
            <CollapsibleSection title="Appearance Preferences" subtitle="Personalize the interface" defaultOpen={false}>
              <AppearanceSettings />
            </CollapsibleSection>
            <CollapsibleSection title="Change Password" subtitle="Update your credentials" defaultOpen={false}>
              <ChangePasswordCard />
            </CollapsibleSection>
          </div>
        </div>
        <SaveChangesBar />
      </motion.div>
    </AdminLayout>
  )
}
