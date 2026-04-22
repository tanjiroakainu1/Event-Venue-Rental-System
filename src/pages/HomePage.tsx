import { Link } from 'react-router-dom'
import { DeveloperCreditHome } from '../components/DeveloperCredit'
import { useAuth } from '../context/useAuth'

const highlights = [
  {
    title: 'Unified authentication',
    body: 'Login and customer registration are in one polished page with role-aware redirect.',
  },
  {
    title: 'Admin control center',
    body: 'Manage venues, booking approvals, users, profile settings, and password updates.',
  },
  {
    title: 'Customer booking journey',
    body: 'Browse venues, request rental dates, and track pending/approved/rejected statuses.',
  },
] as const

const howItWorks = [
  {
    title: '1. Sign in or register',
    body: 'Admins sign in directly, while guests can create a customer account on the same page.',
  },
  {
    title: '2. Request venue rental',
    body: 'Customers choose venue, start date-time, and end date-time, then submit for review.',
  },
  {
    title: '3. Admin decision',
    body: 'Admins approve or reject requests, and customers instantly see status updates.',
  },
] as const

export function HomePage() {
  const { user } = useAuth()
  const appPath = user?.role === 'admin' ? '/admin' : '/customer'

  return (
    <div className="relative min-h-svh overflow-hidden bg-slate-950 text-white">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgb(148,163,184,0.28),transparent)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-0 top-1/3 h-[28rem] w-[28rem] translate-x-1/3 rounded-full bg-zinc-700/25 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 -translate-x-1/3 rounded-full bg-slate-700/20 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto flex min-h-svh max-w-6xl flex-col px-4 pb-[max(4rem,env(safe-area-inset-bottom,0px))] pt-[max(2.5rem,env(safe-area-inset-top,0px))] sm:px-6 sm:pb-16 sm:pt-10 lg:px-8 lg:pb-24 lg:pt-14">
        <header className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-slate-600 to-zinc-700 text-sm font-bold shadow-lg shadow-slate-600/30">
              EV
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 sm:text-[11px]">EVRS</p>
              <p className="truncate text-sm font-medium text-slate-300 sm:whitespace-normal">
                Event Venue Rental System
              </p>
            </div>
          </div>
          <div className="flex w-full flex-row flex-wrap items-stretch justify-end gap-2 sm:w-auto sm:items-center sm:gap-3">
            {user ? (
              <Link
                to={appPath}
                className="inline-flex min-h-11 min-w-[10rem] flex-1 items-center justify-center rounded-xl bg-white px-5 py-3 text-center text-sm font-semibold text-slate-900 shadow-lg shadow-black/20 transition hover:bg-slate-100 sm:min-h-0 sm:min-w-0 sm:flex-none sm:py-2.5"
              >
                Open dashboard
              </Link>
            ) : (
              <>
                <Link
                  to="/auth"
                  className="inline-flex min-h-11 min-w-0 flex-1 basis-[calc(50%-0.25rem)] items-center justify-center rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-center text-sm font-medium text-white backdrop-blur transition hover:bg-white/10 sm:min-h-0 sm:flex-none sm:basis-auto sm:py-2.5"
                >
                  Login
                </Link>
                <Link
                  to="/auth"
                  className="inline-flex min-h-11 min-w-0 flex-1 basis-[calc(50%-0.25rem)] items-center justify-center rounded-xl bg-gradient-to-r from-slate-600 to-zinc-700 px-5 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-slate-600/30 transition hover:opacity-95 sm:min-h-0 sm:flex-none sm:basis-auto sm:py-2.5"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </header>

        <section className="mt-10 sm:mt-14">
          <div className="max-w-3xl">
            <h1 className="text-3xl font-semibold leading-[1.12] tracking-tight sm:text-4xl sm:leading-[1.1] md:text-5xl lg:text-6xl">
              Home for non-users and teams.
              <span className="mt-2 block bg-gradient-to-r from-slate-300 to-zinc-300 bg-clip-text text-transparent">
                Understand the system before you sign in.
              </span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:mt-6 sm:text-lg">
              Event Venue Rental System helps admins run venue operations and helps customers discover spaces, request
              bookings, and track approval status from one connected platform.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              {user ? (
                <Link
                  to={appPath}
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 shadow-xl transition hover:bg-slate-100 sm:w-auto sm:min-h-0"
                >
                  Continue to your workspace
                </Link>
              ) : (
                <>
                  <Link
                    to="/auth"
                    className="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 shadow-xl transition hover:bg-slate-100 sm:w-auto sm:min-h-0"
                  >
                    Login / Register now
                  </Link>
                  <p className="text-sm leading-relaxed text-slate-500 sm:inline-flex sm:max-w-xs sm:items-center">
                    Non-users can explore this home and then proceed to authentication.
                  </p>
                </>
              )}
            </div>
          </div>
        </section>

        {!user && (
          <>
            <section className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {highlights.map((feature) => (
                <article
                  key={feature.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm transition hover:border-white/15 hover:bg-white/[0.06] sm:p-6"
                >
                  <div className="mb-4 h-px w-12 bg-gradient-to-r from-slate-500 to-zinc-600" aria-hidden />
                  <h2 className="text-base font-semibold text-white">{feature.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{feature.body}</p>
                </article>
              ))}
            </section>

            <section className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm sm:mt-12 sm:p-8">
              <h2 className="text-xl font-semibold text-white sm:text-2xl">System flow explained</h2>
              <div className="mt-4 grid gap-3 sm:mt-5 sm:gap-4 md:grid-cols-3">
                {howItWorks.map((step) => (
                  <article key={step.title} className="rounded-xl border border-white/10 bg-slate-900/60 p-4">
                    <h3 className="text-sm font-semibold text-slate-200">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.body}</p>
                  </article>
                ))}
              </div>
            </section>

          </>
        )}

        <footer className="mt-12 border-t border-white/10 pt-6 sm:mt-16 sm:pt-8">
          <div className="flex flex-col gap-8 sm:gap-10">
            <DeveloperCreditHome />
            <div className="text-center text-xs leading-relaxed text-slate-500 sm:text-left sm:text-sm">
              <p className="break-words">
                Demo admin: <span className="font-mono text-slate-400">admin@gmail.com</span>
                <span className="mx-1.5 text-slate-600" aria-hidden>
                  ·
                </span>
                Customer accounts via Register.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
