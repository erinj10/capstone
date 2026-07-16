import { motion } from 'framer-motion'
import { AtSign, MessageSquareShare, ShieldCheck, Users } from 'lucide-react'

const members = [
  {
    name: 'Maricel Cruz',
    role: 'Department Head',
    department: 'Registrar Office',
    status: 'Online',
    documents: 41,
    activity: 'Reviewed 3 approvals',
    initials: 'MC',
  },
  {
    name: 'Jayson Rivera',
    role: 'Document Specialist',
    department: 'Admissions',
    status: 'Away',
    documents: 28,
    activity: 'Shared 5 files',
    initials: 'JR',
  },
  {
    name: 'Leah Pascual',
    role: 'Compliance Officer',
    department: 'Quality Assurance',
    status: 'Offline',
    documents: 17,
    activity: 'Updated shared folder',
    initials: 'LP',
  },
]

interface TeamMembersProps {
  isLoading?: boolean
}

export default function TeamMembers({ isLoading = false }: TeamMembersProps) {
  return (
    <section className="rounded-[28px] border border-slate-200/80 bg-white/80 p-4 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Team members</h3>
          <p className="text-sm text-slate-600">Owners, collaborators, and reviewers across departments.</p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
          <Users className="h-4 w-4" />
          24 active
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {isLoading ? (
          <div className="rounded-[20px] border border-slate-200 bg-slate-50/70 p-4 text-sm text-slate-500 md:col-span-2 xl:col-span-3">
            Loading team roster…
          </div>
        ) : (
          members.map((member, index) => (
          <motion.article
            key={member.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.04 }}
            className="rounded-[24px] border border-slate-200 bg-slate-50/70 p-4"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-sm font-semibold text-white">
                  {member.initials}
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">{member.name}</h4>
                  <p className="text-sm text-slate-600">{member.role}</p>
                </div>
              </div>
              <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${member.status === 'Online' ? 'bg-emerald-100 text-emerald-700' : member.status === 'Away' ? 'bg-amber-100 text-amber-700' : 'bg-slate-200 text-slate-600'}`}>
                {member.status}
              </span>
            </div>

            <div className="mt-4 space-y-2 text-sm text-slate-600">
              <p><span className="font-medium text-slate-700">Department:</span> {member.department}</p>
              <p><span className="font-medium text-slate-700">Documents shared:</span> {member.documents}</p>
              <p><span className="font-medium text-slate-700">Recent activity:</span> {member.activity}</p>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700">
                <ShieldCheck className="h-3.5 w-3.5" />
                View profile
              </button>
              <button type="button" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700">
                <AtSign className="h-3.5 w-3.5" />
                Mention
              </button>
              <button type="button" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700">
                <MessageSquareShare className="h-3.5 w-3.5" />
                Share file
              </button>
            </div>
          </motion.article>
          ))
        )}
      </div>
    </section>
  )
}
