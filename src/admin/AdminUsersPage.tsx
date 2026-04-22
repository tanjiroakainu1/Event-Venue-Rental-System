import { useMemo, useState, type FormEvent } from 'react'
import { PageHeading } from '../components/PageHeading'
import { Modal } from '../components/Modal'
import { fieldLabelClass, textInputClass } from '../components/formClasses'
import { useRental } from '../context/useRental'
import {
  createCustomerByAdmin,
  deleteCustomerByEmail,
  listCustomers,
  updateCustomerByEmail,
} from '../lib/customerStorage'
import { getAdminSystemProfile } from '../lib/systemProfiles'
import type { StoredCustomer } from '../types/user'

type UserForm = {
  email: string
  displayName: string
  password: string
}

const emptyForm: UserForm = {
  email: '',
  displayName: '',
  password: '',
}

type UsageSummary = {
  total: number
  pending: number
  approved: number
  rejected: number
}

type UserRecord = {
  id: string
  email: string
  displayName: string
  role: 'admin' | 'customer'
  managed: boolean
  summary: UsageSummary
}

export function AdminUsersPage() {
  const { bookings, purgeBookingsByCustomerEmail } = useRental()
  const [customers, setCustomers] = useState<StoredCustomer[]>(() => listCustomers())
  const [query, setQuery] = useState('')
  const [formOpen, setFormOpen] = useState(false)
  const [editingEmail, setEditingEmail] = useState<string | null>(null)
  const [form, setForm] = useState<UserForm>(emptyForm)
  const [formError, setFormError] = useState<string | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<StoredCustomer | null>(null)

  const usage = useMemo(() => {
    const map = new Map<string, UsageSummary>()
    for (const booking of bookings) {
      const key = booking.customerEmail.toLowerCase()
      const row = map.get(key) ?? { total: 0, pending: 0, approved: 0, rejected: 0 }
      row.total += 1
      row[booking.status] += 1
      map.set(key, row)
    }
    return map
  }, [bookings])

  const records = useMemo<UserRecord[]>(() => {
    const admin = getAdminSystemProfile()
    const customerRows = customers.map((customer) => ({
      id: customer.id,
      email: customer.email,
      displayName: customer.displayName,
      role: 'customer' as const,
      managed: true,
      summary: usage.get(customer.email.toLowerCase()) ?? {
        total: 0,
        pending: 0,
        approved: 0,
        rejected: 0,
      },
    }))
    return [
      {
        id: admin.id,
        email: admin.email,
        displayName: admin.displayName,
        role: 'admin',
        managed: false,
        summary: { total: 0, pending: 0, approved: 0, rejected: 0 },
      },
      ...customerRows,
    ]
  }, [customers, usage])

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    if (!normalized) return records
    return records.filter(
      (row) =>
        row.id.toLowerCase().includes(normalized) ||
        row.email.toLowerCase().includes(normalized) ||
        row.displayName.toLowerCase().includes(normalized) ||
        row.role.includes(normalized),
    )
  }, [records, query])

  function refreshCustomers() {
    setCustomers(listCustomers())
  }

  function openCreate() {
    setEditingEmail(null)
    setForm(emptyForm)
    setFormError(null)
    setFormOpen(true)
  }

  function openEdit(customer: StoredCustomer) {
    setEditingEmail(customer.email)
    setForm({
      email: customer.email,
      displayName: customer.displayName,
      password: customer.password,
    })
    setFormError(null)
    setFormOpen(true)
  }

  function closeForm() {
    setFormOpen(false)
    setEditingEmail(null)
    setForm(emptyForm)
    setFormError(null)
  }

  function submitForm(e: FormEvent) {
    e.preventDefault()
    setFormError(null)

    if (editingEmail) {
      const result = updateCustomerByEmail(editingEmail, {
        displayName: form.displayName,
        password: form.password,
      })
      if (!result.ok) {
        setFormError(result.message)
        return
      }
      refreshCustomers()
      closeForm()
      return
    }

    const result = createCustomerByAdmin({
      email: form.email,
      displayName: form.displayName.trim() || (form.email.split('@')[0] ?? 'Customer'),
      password: form.password,
    })
    if (!result.ok) {
      setFormError(result.message)
      return
    }
    refreshCustomers()
    closeForm()
  }

  function confirmDelete() {
    if (!deleteTarget) return
    const removed = deleteCustomerByEmail(deleteTarget.email)
    if (removed) {
      purgeBookingsByCustomerEmail(deleteTarget.email)
      refreshCustomers()
    }
    setDeleteTarget(null)
  }

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <PageHeading
            title="User management"
            description="Manage customer accounts. You can add users, edit profile/password, or remove users and their bookings."
          />
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="shrink-0 self-start rounded-xl bg-slate-700 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-slate-700/25 hover:bg-slate-600 sm:mt-1"
        >
          Add customer
        </button>
      </div>

      <div className="mt-2 grid gap-3 sm:grid-cols-3 sm:gap-4">
        <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[var(--shadow-card)] dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total system users</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
            {records.length}
          </p>
        </article>
        <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[var(--shadow-card)] dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Customer users</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
            {customers.length}
          </p>
        </article>
        <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[var(--shadow-card)] dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">With pending requests</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
            {customers.filter((c) => (usage.get(c.email.toLowerCase())?.pending ?? 0) > 0).length}
          </p>
        </article>
      </div>

      <div className="mt-6 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[var(--shadow-card)] dark:border-slate-800 dark:bg-slate-900">
        <label htmlFor="user-search" className={fieldLabelClass}>
          Search system users
        </label>
        <input
          id="user-search"
          className={textInputClass}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by ID, name, email, or role"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 p-12 text-center dark:border-slate-600 dark:bg-slate-900/50">
          <p className="font-medium text-slate-700 dark:text-slate-300">No users found</p>
          <p className="mt-2 text-sm text-slate-500">
            {records.length <= 1 ? 'Create your first customer account.' : 'Try another search term.'}
          </p>
        </div>
      ) : (
        <>
        <ul className="mt-6 space-y-4 lg:hidden">
          {filtered.map((row) => (
            <li
              key={row.email}
              className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[var(--shadow-card)] dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">{row.id}</p>
                  <p className="mt-1 font-semibold text-slate-900 dark:text-white">{row.displayName}</p>
                  <p className="mt-0.5 break-all text-sm text-slate-600 dark:text-slate-400">{row.email}</p>
                </div>
                <span
                  className={
                    row.role === 'admin'
                      ? 'shrink-0 rounded-full bg-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-900 dark:bg-slate-950/60 dark:text-slate-300'
                      : 'shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }
                >
                  {row.role}
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5 text-xs">
                <span className="rounded-full bg-amber-100 px-2 py-1 font-medium text-amber-900 dark:bg-amber-950/60 dark:text-amber-200">
                  Pending {row.summary.pending}
                </span>
                <span className="rounded-full bg-slate-200 px-2 py-1 font-medium text-slate-900 dark:bg-slate-950/60 dark:text-slate-300">
                  Approved {row.summary.approved}
                </span>
                <span className="rounded-full bg-red-100 px-2 py-1 font-medium text-red-900 dark:bg-red-950/60 dark:text-red-200">
                  Rejected {row.summary.rejected}
                </span>
                <span className="rounded-full bg-slate-100 px-2 py-1 font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  Total {row.summary.total}
                </span>
              </div>
              <div className="mt-4">
                {row.managed ? (
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        openEdit({
                          id: row.id,
                          email: row.email,
                          displayName: row.displayName,
                          password: customers.find((c) => c.email === row.email)?.password ?? '',
                        })
                      }
                      className="min-h-10 flex-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800 sm:min-h-0 sm:flex-none sm:py-1.5"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setDeleteTarget({
                          id: row.id,
                          email: row.email,
                          displayName: row.displayName,
                          password: '',
                        })
                      }
                      className="min-h-10 flex-1 rounded-lg border border-red-300 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-950/40 sm:min-h-0 sm:flex-none sm:py-1.5"
                    >
                      Delete
                    </button>
                  </div>
                ) : (
                  <p className="text-xs text-slate-400">Protected system account</p>
                )}
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-6 hidden overflow-x-auto rounded-2xl border border-slate-200/80 bg-white shadow-[var(--shadow-card)] lg:block dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full min-w-[860px] text-left text-sm xl:min-w-[980px]">
            <thead className="border-b border-slate-200 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-800/50">
              <tr>
                <th className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">User ID</th>
                <th className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">Name</th>
                <th className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">Email</th>
                <th className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">Role</th>
                <th className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">Bookings</th>
                <th className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">Status mix</th>
                <th className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filtered.map((row) => (
                <tr key={row.email} className="bg-white dark:bg-slate-900">
                  <td className="px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-400">{row.id}</td>
                  <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">{row.displayName}</td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{row.email}</td>
                  <td className="px-4 py-3">
                    <span
                      className={
                        row.role === 'admin'
                          ? 'rounded-full bg-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-900 dark:bg-slate-950/60 dark:text-slate-300'
                          : 'rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }
                    >
                      {row.role}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-semibold text-slate-800 dark:text-slate-200">
                    {row.summary.total}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1.5 text-xs">
                      <span className="rounded-full bg-amber-100 px-2 py-1 font-medium text-amber-900 dark:bg-amber-950/60 dark:text-amber-200">
                        P {row.summary.pending}
                      </span>
                      <span className="rounded-full bg-slate-200 px-2 py-1 font-medium text-slate-900 dark:bg-slate-950/60 dark:text-slate-300">
                        A {row.summary.approved}
                      </span>
                      <span className="rounded-full bg-red-100 px-2 py-1 font-medium text-red-900 dark:bg-red-950/60 dark:text-red-200">
                        R {row.summary.rejected}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    {row.managed ? (
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            openEdit({
                              id: row.id,
                              email: row.email,
                              displayName: row.displayName,
                              password: customers.find((c) => c.email === row.email)?.password ?? '',
                            })
                          }
                          className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setDeleteTarget({
                              id: row.id,
                              email: row.email,
                              displayName: row.displayName,
                              password: '',
                            })
                          }
                          className="rounded-lg border border-red-300 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-950/40"
                        >
                          Delete
                        </button>
                      </div>
                    ) : (
                      <span className="text-xs text-slate-400">Protected system account</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </>
      )}

      <Modal
        open={formOpen}
        onClose={closeForm}
        title={editingEmail ? 'Edit customer account' : 'Add customer account'}
      >
        <form onSubmit={submitForm} className="space-y-4">
          <div>
            <label htmlFor="u-name" className={fieldLabelClass}>
              Full name
            </label>
            <input
              id="u-name"
              className={textInputClass}
              value={form.displayName}
              onChange={(e) => setForm((prev) => ({ ...prev, displayName: e.target.value }))}
              placeholder="Customer name"
            />
          </div>
          <div>
            <label htmlFor="u-email" className={fieldLabelClass}>
              Email
            </label>
            <input
              id="u-email"
              type="email"
              required
              disabled={!!editingEmail}
              className={textInputClass}
              value={form.email}
              onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
              placeholder="customer@example.com"
            />
            {editingEmail && (
              <p className="mt-1 text-xs text-slate-500">Email cannot be changed for existing users.</p>
            )}
          </div>
          <div>
            <label htmlFor="u-password" className={fieldLabelClass}>
              Password
            </label>
            <input
              id="u-password"
              type="text"
              required
              minLength={6}
              className={textInputClass}
              value={form.password}
              onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
              placeholder="At least 6 characters"
            />
          </div>
          {formError && (
            <p
              className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-200"
              role="alert"
            >
              {formError}
            </p>
          )}
          <div className="flex flex-wrap justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={closeForm}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-slate-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-600"
            >
              {editingEmail ? 'Save changes' : 'Create account'}
            </button>
          </div>
        </form>
      </Modal>

      <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete customer">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Delete account for{' '}
          <strong className="text-slate-900 dark:text-white">{deleteTarget?.displayName}</strong>? This also removes
          all booking records linked to <span className="font-mono">{deleteTarget?.email}</span>.
        </p>
        <div className="mt-6 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => setDeleteTarget(null)}
            className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={confirmDelete}
            className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-500"
          >
            Delete user
          </button>
        </div>
      </Modal>
    </div>
  )
}
