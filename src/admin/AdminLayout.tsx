import { Outlet } from 'react-router-dom'
import { DeveloperCreditFooter } from '../components/DeveloperCredit'
import { DashboardShell, FooterLink } from '../components/DashboardShell'
import { SITE_SHORT_NAME } from '../lib/siteMeta'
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
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6 sm:gap-y-2">
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-slate-600 dark:text-slate-400">
            <FooterLink to="/">Marketing home</FooterLink>
            <span className="text-slate-300 dark:text-slate-600" aria-hidden>
              ·
            </span>
            <span className="font-medium text-slate-600 dark:text-slate-400">{SITE_SHORT_NAME}</span>
          </div>
          <span
            className="hidden h-4 w-px shrink-0 bg-slate-200 sm:block dark:bg-slate-700"
            aria-hidden
          />
          <DeveloperCreditFooter />
        </div>
      }
    >
      <Outlet />
    </DashboardShell>
  )
}
