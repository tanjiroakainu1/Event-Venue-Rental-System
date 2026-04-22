import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './context/AuthProvider'
import { RentalProvider } from './context/RentalProvider'
import { ProtectedRoute } from './components/ProtectedRoute'
import { AiAssistantWidget } from './components/AiAssistantWidget'
import { FloatingParticles } from './components/FloatingParticles'
import { AuthPage } from './auth/AuthPage'
import { HomePage } from './pages/HomePage'
import { AdminLayout } from './admin/AdminLayout'
import { AdminDashboard } from './admin/AdminDashboard'
import { AdminVenuesPage } from './admin/AdminVenuesPage'
import { AdminBookingsPage } from './admin/AdminBookingsPage'
import { AdminUsersPage } from './admin/AdminUsersPage'
import { AdminProfilePage } from './admin/AdminProfilePage'
import { CustomerLayout } from './customer/CustomerLayout'
import { CustomerHome } from './customer/CustomerHome'
import { CustomerBookingsPage } from './customer/CustomerBookingsPage'
import { CustomerProfilePage } from './customer/CustomerProfilePage'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/auth" element={<AuthPage />} />
      <Route
        path="/admin"
        element={
          <ProtectedRoute role="admin">
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="venues" element={<AdminVenuesPage />} />
        <Route path="bookings" element={<AdminBookingsPage />} />
        <Route path="users" element={<AdminUsersPage />} />
        <Route path="profile" element={<AdminProfilePage />} />
      </Route>
      <Route
        path="/customer"
        element={
          <ProtectedRoute role="customer">
            <CustomerLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<CustomerHome />} />
        <Route path="bookings" element={<CustomerBookingsPage />} />
        <Route path="profile" element={<CustomerProfilePage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="relative min-h-svh">
        <FloatingParticles />
        <div className="relative z-10">
          <RentalProvider>
            <AuthProvider>
              <AppRoutes />
              <AiAssistantWidget />
            </AuthProvider>
          </RentalProvider>
        </div>
      </div>
    </BrowserRouter>
  )
}
