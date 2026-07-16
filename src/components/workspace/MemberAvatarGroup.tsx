interface MemberAvatarGroupProps {
  members: Array<{ name: string; initials: string }>
}

export default function MemberAvatarGroup({ members }: MemberAvatarGroupProps) {
  return (
    <div className="flex items-center -space-x-2" aria-label="Active collaborators">
      {members.slice(0, 4).map((member) => (
        <div
          key={member.name}
          className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-slate-900 text-[10px] font-semibold text-white"
          title={member.name}
        >
          {member.initials}
        </div>
      ))}
      {members.length > 4 && (
        <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-slate-100 text-[10px] font-semibold text-slate-700">
          +{members.length - 4}
        </div>
      )}
    </div>
  )
}
