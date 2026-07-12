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
import Booking from './pages/booking/Booking';
import Maintenance from './pages/maintenance/Maintenance';
import Audit from './pages/audit/Audit';
import Reports from './pages/reports/Reports';
import Activity from './pages/activity/Activity';
import Notifications from './pages/notifications/Notifications';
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
          <Route path="/booking" element={<Booking />} />
          <Route path="/maintenance" element={<Maintenance />} />
          <Route path="/audit" element={<Audit />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/activity" element={<Activity />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
