import AdminLayout from '../../layouts/AdminLayout.tsx'
import DashboardCard from '../../components/admin/DashboardCard.tsx'
import WelcomeBanner from '../../components/admin/WelcomeBanner.tsx'
import QuickActions from '../../modules/dashboard/QuickActions.tsx'
import OverviewCards from '../../modules/dashboard/OverviewCards.tsx'
import OCRQueue from '../../modules/dashboard/OCRQueue.tsx'
import TeamActivity from '../../modules/dashboard/TeamActivity.tsx'
import CalendarWidget from '../../modules/dashboard/CalendarWidget.tsx'

export default function Dashboard() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <WelcomeBanner />

        <section className="grid gap-4 xl:grid-cols-[1.3fr_0.7fr]">
          <OverviewCards />
          <QuickActions />
        </section>

        <section className="grid gap-6 xl:grid-cols-[1fr]">
          <div className="grid gap-6">
            <OCRQueue />
            <CalendarWidget />
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <TeamActivity />
          <DashboardCard title="Department Notes" subtitle="Shared workspace updates">
            <div className="space-y-3">
              {[
                ['Draft memo review', 'Pending legal sign-off'],
                ['OCR queue updated', '12 files processed this hour'],
                ['Archive cleanup', '3 folders prepared for retention'],
              ].map(([title, detail]) => (
                <div key={title} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3">
                  <p className="text-sm font-semibold text-slate-800">{title}</p>
                  <p className="mt-1 text-sm text-slate-600">{detail}</p>
                </div>
              ))}
            </div>
          </DashboardCard>
        </section>
      </div>
    </AdminLayout>
  )
}
