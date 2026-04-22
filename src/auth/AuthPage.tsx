import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { DeveloperCreditMuted } from '../components/DeveloperCredit'
import {
  ADMIN_EMAIL,
  DEFAULT_CUSTOMER_EMAIL,
  DEFAULT_CUSTOMER_PASSWORD,
} from '../lib/authConstants'
import { adminQuickCredentials } from '../lib/passwordManager'

type Mode = 'login' | 'register'

const inputClass =
  'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-slate-600 focus:ring-2 focus:ring-slate-600/20 sm:text-sm dark:border-slate-600 dark:bg-slate-800/80 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-slate-500 dark:focus:ring-slate-500/20'

export function AuthPage() {
  const { user, login, registerCustomerAccount } = useAuth()
  const navigate = useNavigate()
  const [mode, setMode] = useState<Mode>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [displayName, setDisplayName] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  if (user) {
    return <Navigate to={user.role === 'admin' ? '/admin' : '/customer'} replace />
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setBusy(true)
    if (mode === 'login') {
      const result = login(email, password)
      if (!result.ok) {
        setError(result.message)
        setBusy(false)
        return
      }
      navigate(email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase() ? '/admin' : '/customer', {
        replace: true,
      })
      setBusy(false)
      return
    }
    const result = registerCustomerAccount(email, password, displayName)
    if (!result.ok) {
      setError(result.message)
      setBusy(false)
      return
    }
    navigate('/customer', { replace: true })
    setBusy(false)
  }

  function quickRedirectLogin(role: 'admin' | 'customer') {
    if (busy) return
    setError(null)
    setBusy(true)

    const credentials =
      role === 'admin'
        ? { ...adminQuickCredentials(), path: '/admin' as const }
        : { email: DEFAULT_CUSTOMER_EMAIL, password: DEFAULT_CUSTOMER_PASSWORD, path: '/customer' as const }
    const result = login(credentials.email, credentials.password)
    if (!result.ok) {
      setError(result.message)
      setBusy(false)
      return
    }
    navigate(credentials.path, { replace: true })
    setBusy(false)
  }

  return (
    <div className="min-h-svh bg-slate-100 pt-[env(safe-area-inset-top,0px)] lg:grid lg:min-h-svh lg:grid-cols-2 lg:pt-0 dark:bg-slate-900">
      <div className="relative hidden overflow-hidden lg:flex lg:flex-col lg:justify-between bg-gradient-to-br from-slate-800 via-slate-800 to-slate-900 px-12 py-14 text-white">
        <div
          className="pointer-events-none absolute -right-24 top-1/4 h-96 w-96 rounded-full bg-slate-500/35 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-slate-500/25 blur-3xl"
          aria-hidden
        />
        <div className="relative">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Event Venue Rental</p>
          <h1 className="mt-6 max-w-md text-4xl font-semibold leading-tight tracking-tight">
            One sign-in. Two tailored experiences.
          </h1>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-slate-300">
            Staff manage inventory and requests; guests explore venues and book — without juggling separate portals.
          </p>
        </div>
        <ul className="relative space-y-4 text-sm text-slate-300">
          <li className="flex gap-3">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-slate-300">
              1
            </span>
            <span>
              <strong className="font-semibold text-white">Unified auth</strong> — same page for login; registration stays
              customer-only.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-slate-300">
              2
            </span>
            <span>
              <strong className="font-semibold text-white">Role-aware routing</strong> — you land in admin or customer
              tools automatically.
            </span>
          </li>
        </ul>
      </div>

      <div className="flex flex-col justify-center px-4 py-8 pb-[max(2rem,env(safe-area-inset-bottom,0px))] sm:px-8 sm:py-12 lg:px-12 lg:py-16 lg:pb-16">
        <div className="mx-auto w-full max-w-md">
          <div className="rounded-2xl border border-slate-200/80 bg-white/95 p-5 shadow-[var(--shadow-elevated)] backdrop-blur-sm dark:border-slate-600 dark:bg-slate-800/95 sm:p-8 md:p-10">
            <div className="flex items-start justify-between gap-3 sm:gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-700 dark:text-slate-500">
                  Welcome
                </p>
                <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
                  {mode === 'login' ? 'Sign in' : 'Create your account'}
                </h2>
              </div>
              <Link
                to="/"
                className="inline-flex min-h-9 shrink-0 items-center rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-500 dark:bg-slate-700 dark:text-slate-100 dark:hover:bg-slate-600"
              >
                Home
              </Link>
            </div>
            <div className="mt-2 text-center lg:text-left">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-700 dark:text-slate-500">
                {mode === 'login' ? 'Login' : 'Register'}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {mode === 'login'
                  ? 'Administrators and customers share this page. New accounts are for customers only.'
                  : 'Register to save favorites and request venue rentals.'}
              </p>
            </div>

            <div className="mt-6 flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800 sm:mt-8">
              <button
                type="button"
                className={`min-h-11 flex-1 rounded-lg py-2.5 text-sm font-semibold transition sm:min-h-0 ${
                  mode === 'login'
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
                onClick={() => {
                  setMode('login')
                  setError(null)
                }}
              >
                Sign in
              </button>
              <button
                type="button"
                className={`min-h-11 flex-1 rounded-lg py-2.5 text-sm font-semibold transition sm:min-h-0 ${
                  mode === 'register'
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
                onClick={() => {
                  setMode('register')
                  setError(null)
                }}
              >
                Register
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              {mode === 'register' && (
                <div>
                  <label htmlFor="displayName" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                    Full name
                  </label>
                  <input
                    id="displayName"
                    autoComplete="name"
                    className={inputClass}
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Jane Doe"
                  />
                </div>
              )}
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  autoComplete={mode === 'login' ? 'username' : 'email'}
                  className={inputClass}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  required
                  minLength={mode === 'register' ? 6 : undefined}
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  className={inputClass}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                />
              </div>

              {error && (
                <p
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-200"
                  role="alert"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={busy}
                className="min-h-12 w-full rounded-xl bg-slate-700 py-3.5 text-sm font-semibold text-white shadow-lg shadow-slate-700/25 transition hover:bg-slate-600 disabled:cursor-not-allowed disabled:opacity-60 sm:min-h-0"
              >
                {busy ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create account'}
              </button>
            </form>

            <div className="mt-5 rounded-xl border border-slate-300/70 bg-slate-100/70 px-4 py-3 dark:border-slate-600/70 dark:bg-slate-700/45">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-800 dark:text-slate-400">
                Quick Redirection
              </p>
              <div className="mt-2 flex flex-col gap-2 min-[420px]:flex-row min-[420px]:flex-wrap">
                <button
                  type="button"
                  onClick={() => quickRedirectLogin('admin')}
                  className="min-h-10 flex-1 rounded-lg bg-slate-700 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-600 min-[420px]:min-h-0 min-[420px]:flex-none min-[420px]:py-1.5"
                >
                  Admin Dashboard
                </button>
                <button
                  type="button"
                  onClick={() => quickRedirectLogin('customer')}
                  className="min-h-10 flex-1 rounded-lg bg-slate-700 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-600 min-[420px]:min-h-0 min-[420px]:flex-none min-[420px]:py-1.5"
                >
                  Customer Dashboard
                </button>
              </div>
            </div>

            <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-center text-xs leading-relaxed text-slate-600 dark:border-slate-600 dark:bg-slate-700/55 dark:text-slate-300">
              <span className="font-semibold text-slate-700 dark:text-slate-300">Demo admin</span> —{' '}
              <span className="font-mono text-[11px] text-slate-800 dark:text-slate-200">{ADMIN_EMAIL}</span>
              <br />
              Password <span className="font-mono text-[11px]">admin123</span>
              <br />
              <span className="font-semibold text-slate-700 dark:text-slate-300">Demo customer</span> —{' '}
              <span className="font-mono text-[11px] text-slate-800 dark:text-slate-200">
                {DEFAULT_CUSTOMER_EMAIL}
              </span>
              <br />
              Password <span className="font-mono text-[11px]">{DEFAULT_CUSTOMER_PASSWORD}</span>
            </div>

            <p className="mt-6 text-center text-sm">
              <Link
                to="/"
                className="font-medium text-slate-700 underline-offset-4 hover:underline dark:text-slate-500"
              >
                ← Back to home
              </Link>
            </p>
            <div className="mt-6 border-t border-slate-200/80 pt-5 dark:border-slate-600/60">
              <DeveloperCreditMuted />
              <p className="mt-2 text-center text-[11px] text-slate-400 dark:text-slate-500">
                Demo sessions are stored locally in this browser.
              </p>
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-slate-500 lg:hidden dark:text-slate-500">
            Secure local demo — data stays on this device.
          </p>
        </div>
      </div>
    </div>
  )
}
