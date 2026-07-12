import { Navigate, Route, Routes, Outlet } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import AuthLayout from './layouts/AuthLayout';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import Dashboard from './pages/dashboard/Dashboard';
import Departments from './pages/organization/Departments';
import Categories from './pages/organization/Categories';
import Employees from './pages/organization/Employees';
import RegisterAsset from './pages/assets/RegisterAsset';
import AssetDirectory from './pages/assets/AssetDirectory';
import AssetDetails from './pages/assets/AssetDetails';
import AllocateAsset from './pages/allocation/AllocateAsset';
import AllocationDirectory from './pages/allocation/AllocationDirectory';
import AllocationDetails from './pages/allocation/AllocationDetails';
import BookingResource from "./pages/booking/BookingResource";
import BookingDirectory from "./pages/booking/BookingDirectory";
import BookingDetails from "./pages/booking/BookingDetails";
import CreateMaintenance from "./pages/maintenance/CreateMaintenance";
import MaintenanceDirectory from "./pages/maintenance/MaintenanceDirectory";
import CreateAudit from "./pages/audit/CreateAudit";
import AuditDirectory from "./pages/audit/AuditDirectory";
import Reports from './pages/reports/Reports';
import ActivityTimeLine from './pages/activity/ActivityTimeline';
import CreateNotification from "./pages/notifications/CreateNotification";
import NotificationDirectory from "./pages/notifications/NotificationDirectory";
import Profile from './pages/profile/Profile';

function PublicRoute() {
  const isAuthenticated = Boolean(localStorage.getItem('token'));
  return isAuthenticated ? <Navigate to="/dashboard" replace /> : <Outlet />;
}

function ProtectedRoute() {
  const isAuthenticated = Boolean(localStorage.getItem('token'));
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}

function App() {
  return (
    <Routes>
      <Route element={<PublicRoute />}>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/organization/departments" element={<Departments />} />
          <Route path="/organization/categories" element={<Categories />} />
          <Route path="/organization/employees" element={<Employees />} />
          <Route path="/assets/register" element={<RegisterAsset />} />
          <Route path="/assets/directory" element={<AssetDirectory />} />
          <Route path="/assets/:id" element={<AssetDetails />} />
          <Route path="/allocation/directory" element={<AllocationDirectory />} />
          <Route path="/allocation/create" element={<AllocateAsset />} />
          <Route path="/allocation/:id" element={<AllocationDetails />} />
          <Route path="/booking/create" element={<BookingResource />} />
          <Route path="/booking/directory" element={<BookingDirectory />} />
          <Route path="/booking/:id" element={<BookingDetails />} />
          <Route path="/maintenance/create" element={<CreateMaintenance />} />
          <Route path="/maintenance/directory" element={<MaintenanceDirectory />} />
          <Route path="/audit/create" element={<CreateAudit />} />
          <Route path="/audit/directory" element={<AuditDirectory />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/notifications/create" element={<CreateNotification />} />
          <Route path="/notifications/directory" element={<NotificationDirectory />} />
          <Route path="/activity" element={<ActivityTimeLine />} />
          { /* /profile temporarily disabled until backend profile API is fixed */ }
          { /* <Route path="/profile" element={<Profile />} /> */ }
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
