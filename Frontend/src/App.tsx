import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts';
import { useAuth } from './hooks';

// Import pages using new MVC structure
import LoginPage from './pages/LoginPage';
import { default as PublicHome } from './pages/public/PublicHome';
import { default as PublicRooms } from './pages/public/PublicRooms';

// Admin Pages
import { default as AdminLayout } from './pages/admin/AdminLayout';
import { default as AdminDashboard } from './pages/admin/AdminDashboard';
import { default as RoomManagement } from './pages/admin/RoomManagement';
import { default as TenantManagement } from './pages/admin/TenantManagement';
import { default as ContractManagement } from './pages/admin/ContractManagement';
import { default as InvoiceManagement } from './pages/admin/InvoiceManagement';
import { default as ServiceManagement } from './pages/admin/ServiceManagement';
import { default as SettingsPage } from './pages/admin/SettingsPage';
import { default as RequestManagement } from './pages/admin/RequestManagement';

// User Pages
import { default as StudentLayout } from './pages/user/StudentLayout';
import { default as StudentDashboard } from './pages/user/StudentDashboard';
import { default as StudentProfile } from './pages/user/StudentProfile';
import { default as StudentRoom } from './pages/user/StudentRoom';
import { default as StudentContract } from './pages/user/StudentContract';
import { default as StudentInvoices } from './pages/user/StudentInvoices';

// User interface (for backward compatibility)
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'student';
  tenantId?: string;
}

// Protected Route Component
function ProtectedRoute({ 
  children, 
  requiredRole 
}: { 
  children: React.ReactNode; 
  requiredRole?: 'admin' | 'student';
}) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Đang tải...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to={user.role === 'admin' ? '/admin' : '/student'} replace />;
  }

  return <>{children}</>;
}

// App Routes Component
function AppRoutes() {
  const { user, logout } = useAuth();

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<PublicHome />} />
      <Route path="/phong-trong" element={<PublicRooms />} />
      
      {/* Login Route */}
      <Route 
        path="/login" 
        element={
          user ? (
            <Navigate to={user.role === 'admin' ? '/admin' : '/student'} replace />
          ) : (
            <LoginPage onLogin={() => {}} />
          )
        } 
      />

      {/* Admin Routes */}
      <Route 
        path="/admin/*" 
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout user={user!} onLogout={logout}>
              <Routes>
                <Route index element={<AdminDashboard />} />
                <Route path="phong" element={<RoomManagement />} />
                <Route path="nguoi-thue" element={<TenantManagement />} />
                <Route path="hop-dong" element={<ContractManagement />} />
                <Route path="hoa-don" element={<InvoiceManagement />} />
                <Route path="dich-vu" element={<ServiceManagement />} />
                <Route path="settings" element={<SettingsPage user={user!} />} />
                <Route path="yeu-cau" element={<RequestManagement />} />
              </Routes>
            </AdminLayout>
          </ProtectedRoute>
        } 
      />

      {/* Student Routes */}
      <Route 
        path="/student/*" 
        element={
          <ProtectedRoute requiredRole="student">
            <StudentLayout user={user!} onLogout={logout}>
              <Routes>
                <Route index element={<StudentDashboard />} />
                <Route path="profile" element={<StudentProfile />} />
                <Route path="phong" element={<StudentRoom />} />
                <Route path="hop-dong" element={<StudentContract />} />
                <Route path="hoa-don" element={<StudentInvoices />} />
              </Routes>
            </StudentLayout>
          </ProtectedRoute>
        } 
      />

      {/* Redirect unknown routes */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

// Main App Component
function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;