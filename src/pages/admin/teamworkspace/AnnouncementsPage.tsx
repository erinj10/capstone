import FeaturePage from './FeaturePage'
import Announcements from '../../../modules/workspace/Announcements'

export default function AnnouncementsPage() {
  return (
    <FeaturePage
      title="Announcements"
      description="Keep leadership updates, reminders, and shared notices clearly separated from day-to-day collaboration."
      eyebrow="Team Workspace / Announcements"
    >
      <Announcements />
    </FeaturePage>
  )
}
