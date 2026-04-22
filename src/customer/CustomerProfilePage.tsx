import { useMemo, useState, type FormEvent } from 'react'
import { PageHeading } from '../components/PageHeading'
import { useAuth } from '../context/useAuth'
import { findCustomerByEmail } from '../lib/customerStorage'

export function CustomerProfilePage() {
  const { user, changePassword } = useAuth()
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const profile = useMemo(() => (user ? findCustomerByEmail(user.email) : undefined), [user])
  if (!user || !profile) return null

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setSuccess(null)
    if (newPassword !== confirmPassword) {
      setError('New password and confirmation do not match.')
      return
    }
    const result = changePassword(currentPassword, newPassword)
    if (!result.ok) {
      setError(result.message)
      return
    }
    setCurrentPassword('')
    setNewPassword('')
    setConfirmPassword('')
    setSuccess('Password updated successfully.')
  }

  return (
    <div>
      <PageHeading
        title="Customer profile"
        description="Review your profile details and change your account password."
      />

      <div className="grid gap-5 sm:gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[var(--shadow-card)] sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-semibold text-slate-900 sm:text-lg dark:text-white">Account details</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div>
              <dt className="text-slate-500">Role</dt>
              <dd className="font-medium text-slate-900 dark:text-white">Customer</dd>
            </div>
            <div>
              <dt className="text-slate-500">Display name</dt>
              <dd className="break-words font-medium text-slate-900 dark:text-white">{profile.displayName}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Email</dt>
              <dd className="break-all font-medium text-slate-900 dark:text-white">{profile.email}</dd>
            </div>
            <div>
              <dt className="text-slate-500">User ID</dt>
              <dd className="break-all font-mono text-sm font-semibold text-slate-900 sm:text-base dark:text-white">
                {profile.id}
              </dd>
            </div>
          </dl>
        </section>

        <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[var(--shadow-card)] sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-semibold text-slate-900 sm:text-lg dark:text-white">Change password</h2>
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div>
              <label htmlFor="customer-current-pass" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Current password
              </label>
              <input
                id="customer-current-pass"
                type="password"
                required
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-slate-600 focus:ring-2 focus:ring-slate-600/20 dark:border-slate-600 dark:bg-slate-800/80 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-slate-500 dark:focus:ring-slate-500/20"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="customer-new-pass" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                New password
              </label>
              <input
                id="customer-new-pass"
                type="password"
                required
                minLength={6}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-slate-600 focus:ring-2 focus:ring-slate-600/20 dark:border-slate-600 dark:bg-slate-800/80 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-slate-500 dark:focus:ring-slate-500/20"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="customer-confirm-pass" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Confirm new password
              </label>
              <input
                id="customer-confirm-pass"
                type="password"
                required
                minLength={6}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-slate-600 focus:ring-2 focus:ring-slate-600/20 dark:border-slate-600 dark:bg-slate-800/80 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-slate-500 dark:focus:ring-slate-500/20"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
            {error && (
              <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-200">
                {error}
              </p>
            )}
            {success && (
              <p className="rounded-xl border border-slate-300 bg-slate-100 px-3 py-2 text-sm text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                {success}
              </p>
            )}
            <button
              type="submit"
              className="min-h-11 w-full rounded-xl bg-slate-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-600 sm:min-h-0 sm:w-auto"
            >
              Update password
            </button>
          </form>
        </section>
      </div>
    </div>
  )
}
