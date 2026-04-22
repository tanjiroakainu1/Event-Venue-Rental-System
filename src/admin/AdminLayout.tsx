import { Outlet } from 'react-router-dom'
import { DashboardShell, FooterLink } from '../components/DashboardShell'
import { useAuth } from '../context/useAuth'

export function AdminLayout() {
  const { user, logout } = useAuth()
  if (!user) return null

  return (
    <DashboardShell
      accent="admin"
      badge="Administrator"
      headline="Venue control center"
      user={user}
      onLogout={logout}
      nav={[
        { to: '/admin', label: 'Dashboard', end: true },
        { to: '/admin/venues', label: 'Venues' },
        { to: '/admin/bookings', label: 'Bookings' },
        { to: '/admin/users', label: 'Users' },
        { to: '/admin/profile', label: 'Profile' },
      ]}
      footer={
        <>
          <FooterLink to="/">Back to marketing home</FooterLink>
          <span className="mx-2 text-slate-300 dark:text-slate-600" aria-hidden>
            ·
          </span>
          <span className="text-slate-500">Event Venue Rental System</span>
        </>
      }
    >
      <Outlet />
    </DashboardShell>
  )
}
