import FeaturePage from './FeaturePage'
import TeamMembers from '../../../modules/workspace/TeamMembers'

export default function TeamMembersPage() {
  return (
    <FeaturePage
      title="Team Members"
      description="View department collaborators, roles, availability, and collaboration activity in one focused view."
      eyebrow="Team Workspace / Members"
    >
      <TeamMembers />
    </FeaturePage>
  )
}
