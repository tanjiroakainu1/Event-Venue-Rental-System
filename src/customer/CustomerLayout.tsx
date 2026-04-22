import { Outlet } from 'react-router-dom'
import { DashboardShell, FooterLink } from '../components/DashboardShell'
import { useAuth } from '../context/useAuth'

export function CustomerLayout() {
  const { user, logout } = useAuth()
  if (!user) return null

  return (
    <DashboardShell
      accent="customer"
      badge="Customer"
      headline="Discover & book venues"
      user={user}
      onLogout={logout}
      nav={[
        { to: '/customer', label: 'Browse', end: true },
        { to: '/customer/bookings', label: 'My bookings' },
        { to: '/customer/profile', label: 'Profile' },
      ]}
      footer={
        <>
          Signed in as <span className="font-medium text-slate-700 dark:text-slate-300">{user.email}</span>
          <span className="mx-2 text-slate-300 dark:text-slate-600" aria-hidden>
            ·
          </span>
          <FooterLink to="/">Home</FooterLink>
        </>
      }
    >
      <Outlet />
    </DashboardShell>
  )
}
