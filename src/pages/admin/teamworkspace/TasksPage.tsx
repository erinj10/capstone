import FeaturePage from './FeaturePage'
import Tasks from '../../../modules/workspace/Tasks'

export default function TasksPage() {
  return (
    <FeaturePage
      title="Tasks"
      description="Keep document-related work separated into a focused task board for future workflow automation."
      eyebrow="Team Workspace / Tasks"
    >
      <Tasks />
    </FeaturePage>
  )
}
