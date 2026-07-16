import { Route, Routes } from 'react-router-dom'
import Login from './pages/auth/Login'
import Dashboard from './pages/admin/Dashboard'
import Profile from './pages/admin/Profile'
import FileManagement from './pages/admin/FileManagement'
import OCRCenter from './pages/admin/OCRCenter'
import OCRHistoryPage from './pages/admin/ocr/OCRHistoryPage'
import OCROverviewPage from './pages/admin/ocr/OCROverviewPage'
import OCRQueuePage from './pages/admin/ocr/OCRQueuePage'
import OCRSearchPage from './pages/admin/ocr/OCRSearchPage'
import OCRUploadPage from './pages/admin/ocr/OCRUploadPage'
import LandingPage from './pages/landing/LandingPage'
import SmartSearch from './pages/admin/SmartSearch'
import SharedWithMe from './pages/admin/SharedWithMe'
import Recent from './pages/admin/Recent'
import Starred from './pages/admin/Starred'
import Spam from './pages/admin/Spam'
import Trash from './pages/admin/Trash'
import TeamWorkspace from './pages/admin/TeamWorkspace'
import CalendarPage from './pages/admin/Calendar'
import DepartmentSettings from './pages/admin/DepartmentSettings'
import HelpSupport from './pages/admin/HelpSupport'
import StoragePage from './pages/admin/Storage'
import SharedFoldersPage from './pages/admin/teamworkspace/SharedFoldersPage'
import TeamMembersPage from './pages/admin/teamworkspace/TeamMembersPage'
import AnnouncementsPage from './pages/admin/teamworkspace/AnnouncementsPage'
import CollaborationPage from './pages/admin/teamworkspace/CollaborationPage'
import TasksPage from './pages/admin/teamworkspace/TasksPage'
import SettingsPage from './pages/admin/teamworkspace/SettingsPage'
import SuperAdminDashboardPage from './pages/super-admin/Dashboard'
import SuperAdminProfilePage from './pages/super-admin/Profile'
import SuperAdminUserManagementPage from './pages/super-admin/UserManagement'
import SuperAdminDepartmentManagementPage from './pages/super-admin/DepartmentManagement'
import SuperAdminRolesPermissionsPage from './pages/super-admin/RolesPermissions'
import SuperAdminOrganizationPage from './pages/super-admin/Organization'
import SuperAdminAnnouncementCenterPage from './pages/super-admin/AnnouncementCenter'
import SuperAdminStorageManagementPage from './pages/super-admin/StorageManagement'
import SuperAdminTicketQueuePage from './pages/super-admin/TicketQueue'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/file-management" element={<FileManagement />} />
      <Route path="/ocr-center" element={<OCRCenter />} />
      <Route path="/ocr-center/overview" element={<OCROverviewPage />} />
      <Route path="/ocr-center/upload" element={<OCRUploadPage />} />
      <Route path="/ocr-center/queue" element={<OCRQueuePage />} />
      <Route path="/ocr-center/search" element={<OCRSearchPage />} />
      <Route path="/ocr-center/history" element={<OCRHistoryPage />} />
      <Route path="/smart-search" element={<SmartSearch />} />
      <Route path="/library/shared" element={<SharedWithMe />} />
      <Route path="/library/recent" element={<Recent />} />
      <Route path="/library/starred" element={<Starred />} />
      <Route path="/library/spam" element={<Spam />} />
      <Route path="/library/trash" element={<Trash />} />
      <Route path="/team-workspace" element={<TeamWorkspace />} />
      <Route path="/calendar" element={<CalendarPage />} />
      <Route path="/department-settings" element={<DepartmentSettings />} />
      <Route path="/help-support" element={<HelpSupport />} />
      <Route path="/storage" element={<StoragePage />} />
      <Route path="/team-workspace/shared-folders" element={<SharedFoldersPage />} />
      <Route path="/team-workspace/members" element={<TeamMembersPage />} />
      <Route path="/team-workspace/announcements" element={<AnnouncementsPage />} />
      <Route path="/team-workspace/collaboration" element={<CollaborationPage />} />
      <Route path="/team-workspace/tasks" element={<TasksPage />} />
      <Route path="/team-workspace/settings" element={<SettingsPage />} />
      <Route path="/super-admin" element={<SuperAdminDashboardPage />} />
      <Route path="/super-admin/profile" element={<SuperAdminProfilePage />} />
      <Route path="/super-admin/users" element={<SuperAdminUserManagementPage />} />
      <Route path="/super-admin/departments" element={<SuperAdminDepartmentManagementPage />} />
      <Route path="/super-admin/roles" element={<SuperAdminRolesPermissionsPage />} />
      <Route path="/super-admin/organization" element={<SuperAdminOrganizationPage />} />
      <Route path="/super-admin/announcements" element={<SuperAdminAnnouncementCenterPage />} />
      <Route path="/super-admin/storage" element={<SuperAdminStorageManagementPage />} />
      <Route path="/super-admin/tickets" element={<SuperAdminTicketQueuePage />} />
      <Route path="/super-admin/:section" element={<SuperAdminDashboardPage />} />
    </Routes>
  )
}

export default App
