import { Mail, Phone, MessageCircle, Building2 } from 'lucide-react'
import { supportChannels } from './mockData'

export default function ContactSupport() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Contact support</h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Reach the right support channel quickly and keep your department requests moving.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {supportChannels.map((channel) => {
          const iconMap = {
            Mail: <Mail className="h-5 w-5" />,
            Phone: <Phone className="h-5 w-5" />,
            MessageCircle: <MessageCircle className="h-5 w-5" />,
            Building2: <Building2 className="h-5 w-5" />,
          }
          return (
            <div key={channel.id} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-950/70">
              <div className="rounded-2xl bg-yellow-100 p-3 text-yellow-700 inline-flex">{iconMap[channel.icon as keyof typeof iconMap]}</div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">{channel.title}</h3>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">{channel.details}</p>
              <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">{channel.hint}</p>
            </div>
          )
        })}
      </div>

      <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-950/80">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Support contact form</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <label className="text-sm text-slate-700 dark:text-slate-200">
            <span className="mb-2 block font-semibold text-slate-900 dark:text-white">Your name</span>
            <input className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-900 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" placeholder="Department Admin" />
          </label>
          <label className="text-sm text-slate-700 dark:text-slate-200">
            <span className="mb-2 block font-semibold text-slate-900 dark:text-white">Preferred contact method</span>
            <select className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-900 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100">
              <option>Email</option>
              <option>Phone</option>
              <option>Office visit</option>
            </select>
          </label>
        </div>
        <label className="mt-4 block text-sm text-slate-700 dark:text-slate-200">
          <span className="mb-2 block font-semibold text-slate-900 dark:text-white">Message</span>
          <textarea className="min-h-28 w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-900 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" placeholder="Describe what you need help with." />
        </label>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white">Send request</button>
          <button type="button" className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-300">Cancel</button>
        </div>
      </div>
    </div>
  )
}
