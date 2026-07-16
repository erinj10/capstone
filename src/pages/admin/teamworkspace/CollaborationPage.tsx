import FeaturePage from './FeaturePage'
import Comments from '../../../modules/workspace/Comments'

export default function CollaborationPage() {
  return (
    <FeaturePage
      title="Document Collaboration"
      description="Use this space to review comments, shared notes, mentions, and approval-focused collaboration threads."
      eyebrow="Team Workspace / Collaboration"
    >
      <Comments />
    </FeaturePage>
  )
}
