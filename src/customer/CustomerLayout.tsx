import { Outlet } from 'react-router-dom'
import { DeveloperCreditFooter } from '../components/DeveloperCredit'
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
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6 sm:gap-y-2">
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-slate-600 dark:text-slate-400">
            <span className="text-slate-500 dark:text-slate-500">Signed in as</span>
            <span className="max-w-[min(100%,16rem)] truncate font-medium text-slate-800 dark:text-slate-200 sm:max-w-[20rem]">
              {user.email}
            </span>
            <span className="text-slate-300 dark:text-slate-600" aria-hidden>
              ·
            </span>
            <FooterLink to="/">Home</FooterLink>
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
