import FeaturePage from './FeaturePage'
import SharedFolders from '../../../modules/workspace/SharedFolders'

export default function SharedFoldersPage() {
  return (
    <FeaturePage
      title="Shared Folders"
      description="Review, organize, and manage the department folders prepared for collaboration and review."
      eyebrow="Team Workspace / Shared Folders"
    >
      <SharedFolders />
    </FeaturePage>
  )
}
