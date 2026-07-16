import AnnouncementCard from '../../components/help/AnnouncementCard'
import { announcements } from './mockData'

export default function Announcements() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Announcements</h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Stay informed about maintenance windows, security advisories, and release highlights.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {announcements.map((announcement) => <AnnouncementCard key={announcement.id} {...announcement} />)}
      </div>
    </div>
  )
}
