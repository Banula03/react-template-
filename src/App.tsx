import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './components/DashboardLayout';
import DashboardPage  from './pages/DashboardPage';
import AnalyticsPage  from './pages/AnalyticsPage';
import ReportsPage    from './pages/ReportsPage';
import UsersPage      from './pages/UsersPage';
import ProfilePage    from './pages/ProfilePage';
import SettingsPage   from './pages/SettingsPage';
import ProjectsPage   from './pages/ProjectsPage';
import TasksPage      from './pages/TasksPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route index            element={<DashboardPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
          <Route path="reports"   element={<ReportsPage />} />
          <Route path="users"     element={<UsersPage />} />
          <Route path="profile"   element={<ProfilePage />} />
          <Route path="settings"  element={<SettingsPage />} />
          <Route path="projects"  element={<ProjectsPage />} />
          <Route path="tasks"     element={<TasksPage />} />
          <Route path="*"         element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
