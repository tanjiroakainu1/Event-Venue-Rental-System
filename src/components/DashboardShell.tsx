import { useState, type ReactNode } from 'react'
import { Link, NavLink } from 'react-router-dom'
import type { AuthUser } from '../types/user'

export type DashboardNavItem = { to: string; label: string; end?: boolean }

type Accent = 'admin' | 'customer'

type DashboardShellProps = {
  accent: Accent
  badge: string
  headline: string
  user: AuthUser
  onLogout: () => void
  nav: DashboardNavItem[]
  footer: ReactNode
  children: ReactNode
}

function navClass(accent: Accent, isActive: boolean) {
  const base =
    'block rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:inline-block sm:px-4 dark:focus-visible:ring-offset-slate-900'
  if (isActive) {
    return accent === 'admin'
      ? `${base} bg-slate-700 text-white shadow-md shadow-slate-700/25 focus-visible:ring-slate-600`
      : `${base} bg-slate-700 text-white shadow-md shadow-slate-700/25 focus-visible:ring-slate-600`
  }
  return `${base} text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white focus-visible:ring-slate-400`
}

function accentBadgeClass(accent: Accent) {
  return accent === 'admin'
    ? 'text-slate-700 dark:text-slate-500'
    : 'text-slate-700 dark:text-slate-500'
}

export function DashboardShell({
  accent,
  badge,
  headline,
  user,
  onLogout,
  nav,
  footer,
  children,
}: DashboardShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="flex min-h-svh flex-col bg-[radial-gradient(ellipse_120%_80%_at_50%_-20%,rgb(148,163,184,0.14),transparent)] dark:bg-[radial-gradient(ellipse_120%_80%_at_50%_-20%,rgb(148,163,184,0.2),transparent)]">
      <header className="sticky top-0 z-10 border-b border-slate-200/80 bg-white/90 pt-[env(safe-area-inset-top,0px)] backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-900/90">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:gap-4 sm:px-6 sm:py-5 lg:px-8">
          <div className="flex min-w-0 flex-1 items-start gap-2 sm:min-w-0 sm:flex-none sm:gap-3">
            <button
              type="button"
              className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800 sm:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open sidebar"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div
              className={`mt-0.5 hidden h-10 w-1 shrink-0 rounded-full sm:block ${
                accent === 'admin' ? 'bg-slate-600' : 'bg-slate-600'
              }`}
              aria-hidden
            />
            <div className="min-w-0 flex-1 sm:flex-none">
              <p className={`text-[10px] font-bold uppercase tracking-[0.18em] sm:text-[11px] ${accentBadgeClass(accent)}`}>
                {badge}
              </p>
              <p className="mt-0.5 truncate text-sm font-semibold text-slate-900 sm:mt-1 sm:text-base dark:text-white">
                {headline}
              </p>
            </div>
          </div>
          <div className="flex w-full shrink-0 items-center justify-end gap-2 sm:w-auto sm:gap-3">
            <div className="hidden min-w-0 max-w-[12rem] text-right sm:block md:max-w-xs">
              <p className="truncate text-sm font-medium text-slate-900 dark:text-white">{user.displayName}</p>
              <p className="truncate text-xs text-slate-500 dark:text-slate-400">{user.email}</p>
            </div>
            <button
              type="button"
              onClick={onLogout}
              className="min-h-11 shrink-0 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 sm:min-h-0 sm:px-4 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-slate-500 dark:hover:bg-slate-700/80"
            >
              Sign out
            </button>
          </div>
        </div>
        <nav
          className="mx-auto hidden max-w-6xl flex-wrap gap-1 px-4 pb-3 sm:flex sm:gap-1.5 sm:px-6 sm:pb-4 lg:px-8"
          aria-label="Section navigation"
        >
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => navClass(accent, isActive)}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-[60] sm:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-[1px]"
            onClick={() => setMobileOpen(false)}
            aria-label="Close sidebar overlay"
          />
          <aside className="relative flex h-full w-[min(100%-2.5rem,20rem)] max-w-sm flex-col border-r border-slate-200 bg-white p-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-[max(1rem,env(safe-area-inset-top))] shadow-xl dark:border-slate-700 dark:bg-slate-900">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className={`text-[11px] font-bold uppercase tracking-[0.18em] ${accentBadgeClass(accent)}`}>{badge}</p>
                <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">{headline}</p>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Close sidebar"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="mb-4 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/60">
              <p className="text-sm font-medium text-slate-900 dark:text-white">{user.displayName}</p>
              <p className="truncate text-xs text-slate-500 dark:text-slate-400">{user.email}</p>
            </div>

            <nav className="flex-1 space-y-1 overflow-y-auto overscroll-contain" aria-label="Mobile section navigation">
              {nav.map((item) => (
                <NavLink
                  key={`mobile-${item.to}`}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => `${navClass(accent, isActive)} w-full text-left`}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onLogout()
              }}
              className="mt-5 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700/80"
            >
              Sign out
            </button>
          </aside>
        </div>
      )}

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
        {children}
      </main>

      <footer className="mt-auto border-t border-slate-200/80 bg-white/60 py-6 text-center text-xs text-slate-500 backdrop-blur-sm sm:py-8 sm:text-sm dark:border-slate-800/80 dark:bg-slate-900/40 dark:text-slate-500">
        <div className="mx-auto max-w-6xl px-4 pb-[env(safe-area-inset-bottom,0px)] sm:px-6 lg:px-8">
          {footer}
        </div>
      </footer>
    </div>
  )
}

export function FooterLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="font-medium text-slate-700 underline-offset-4 transition hover:text-slate-600 hover:underline dark:text-slate-500 dark:hover:text-slate-400"
    >
      {children}
    </Link>
  )
}
