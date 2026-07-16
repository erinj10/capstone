import FeaturePage from './FeaturePage'
import WorkspaceSettings from '../../../modules/workspace/WorkspaceSettings'

export default function SettingsPage() {
  return (
    <FeaturePage
      title="Workspace Settings"
      description="Adjust collaboration preferences, permissions, and workspace defaults in a dedicated settings view."
      eyebrow="Team Workspace / Settings"
    >
      <WorkspaceSettings />
    </FeaturePage>
  )
}
