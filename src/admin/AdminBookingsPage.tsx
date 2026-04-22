import { useMemo } from 'react'
import { useRental } from '../context/useRental'
import { PageHeading } from '../components/PageHeading'
import { BookingStatusBadge } from '../components/BookingStatusBadge'
import { formatDateTime } from '../lib/formatDates'

export function AdminBookingsPage() {
  const { bookings, setBookingStatus } = useRental()

  const sorted = useMemo(
    () => [...bookings].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    [bookings],
  )

  return (
    <div>
      <PageHeading
        title="Bookings"
        description="Review rental requests from customers. Approve to confirm or reject to decline. Customers see status updates on their bookings page."
      />

      {sorted.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-slate-200/80 bg-white p-12 text-center shadow-[var(--shadow-card)] dark:border-slate-800 dark:bg-slate-900">
          <p className="font-medium text-slate-700 dark:text-slate-300">No booking requests yet</p>
          <p className="mt-2 text-sm text-slate-500">Requests appear when customers submit the rental form.</p>
        </div>
      ) : (
        <>
        <ul className="mt-8 space-y-4 md:hidden">
          {sorted.map((b) => (
            <li
              key={b.id}
              className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[var(--shadow-card)] dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h2 className="text-base font-semibold text-slate-900 dark:text-white">{b.venueName}</h2>
                <BookingStatusBadge status={b.status} />
              </div>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                <span className="font-medium text-slate-800 dark:text-slate-200">{b.customerName}</span>
                <span className="mt-0.5 block break-all text-xs text-slate-500">{b.customerEmail}</span>
              </p>
              <dl className="mt-3 grid gap-2 text-sm text-slate-600 dark:text-slate-300">
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">Start</dt>
                  <dd className="mt-0.5 break-words">{formatDateTime(b.startAt)}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">End</dt>
                  <dd className="mt-0.5 break-words">{formatDateTime(b.endAt)}</dd>
                </div>
              </dl>
              {b.status === 'pending' ? (
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setBookingStatus(b.id, 'approved')}
                    className="min-h-10 flex-1 rounded-lg bg-slate-700 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-600 sm:min-h-0 sm:flex-none sm:py-1.5"
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => setBookingStatus(b.id, 'rejected')}
                    className="min-h-10 flex-1 rounded-lg border border-red-300 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-950/40 sm:min-h-0 sm:flex-none sm:py-1.5"
                  >
                    Reject
                  </button>
                </div>
              ) : null}
            </li>
          ))}
        </ul>

        <div className="mt-8 hidden overflow-x-auto rounded-2xl border border-slate-200/80 bg-white shadow-[var(--shadow-card)] md:block dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full min-w-[640px] text-left text-sm lg:min-w-[720px]">
            <thead className="border-b border-slate-200 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-800/50">
              <tr>
                <th className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">Venue</th>
                <th className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">Customer</th>
                <th className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">Start</th>
                <th className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">End</th>
                <th className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">Status</th>
                <th className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {sorted.map((b) => (
                <tr key={b.id} className="bg-white dark:bg-slate-900">
                  <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">{b.venueName}</td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                    <div>{b.customerName}</div>
                    <div className="text-xs text-slate-500">{b.customerEmail}</div>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-slate-600 dark:text-slate-300">
                    {formatDateTime(b.startAt)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-slate-600 dark:text-slate-300">
                    {formatDateTime(b.endAt)}
                  </td>
                  <td className="px-4 py-3">
                    <BookingStatusBadge status={b.status} />
                  </td>
                  <td className="px-4 py-3">
                    {b.status === 'pending' ? (
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => setBookingStatus(b.id, 'approved')}
                          className="rounded-lg bg-slate-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-600"
                        >
                          Approve
                        </button>
                        <button
                          type="button"
                          onClick={() => setBookingStatus(b.id, 'rejected')}
                          className="rounded-lg border border-red-300 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-950/40"
                        >
                          Reject
                        </button>
                      </div>
                    ) : (
                      <span className="text-xs text-slate-400">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </>
      )}
    </div>
  )
}
