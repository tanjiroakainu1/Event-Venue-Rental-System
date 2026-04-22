import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { useRental } from '../context/useRental'
import { PageHeading } from '../components/PageHeading'
import { BookingStatusBadge } from '../components/BookingStatusBadge'
import { formatDateTime } from '../lib/formatDates'

export function CustomerBookingsPage() {
  const { user } = useAuth()
  const { bookings } = useRental()

  const mine = useMemo(() => {
    if (!user) return []
    const email = user.email.toLowerCase()
    return [...bookings]
      .filter((b) => b.customerEmail.toLowerCase() === email)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }, [bookings, user])

  return (
    <div>
      <PageHeading
        title="My bookings"
        description="Pending requests await admin review. Approved and rejected rentals stay visible for your records."
      />

      {mine.length === 0 ? (
        <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-white px-6 py-16 text-center shadow-[var(--shadow-card)] dark:border-slate-800 dark:bg-slate-900 sm:py-20">
          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.25} aria-hidden>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5a2.25 2.25 0 0 0 2.25-2.25m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5a2.25 2.25 0 0 1 2.25 2.25v7.5"
              />
            </svg>
          </div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">No bookings yet</h2>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Submit a rental request from Browse. Status updates appear here after the admin reviews it.
          </p>
          <Link
            to="/customer"
            className="mt-6 rounded-xl bg-slate-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-600"
          >
            Browse venues
          </Link>
        </div>
      ) : (
        <ul className="mt-8 space-y-4">
          {mine.map((b) => (
            <li
              key={b.id}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[var(--shadow-card)] dark:border-slate-800 dark:bg-slate-900 sm:flex sm:items-start sm:justify-between sm:gap-6"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{b.venueName}</h2>
                  <BookingStatusBadge status={b.status} />
                </div>
                <dl className="mt-3 grid gap-2 text-sm text-slate-600 dark:text-slate-400 sm:grid-cols-2">
                  <div className="min-w-0">
                    <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">Start</dt>
                    <dd className="mt-0.5 break-words text-slate-800 dark:text-slate-200">
                      {formatDateTime(b.startAt)}
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">End</dt>
                    <dd className="mt-0.5 break-words text-slate-800 dark:text-slate-200">
                      {formatDateTime(b.endAt)}
                    </dd>
                  </div>
                </dl>
                <p className="mt-3 text-xs text-slate-500">
                  Requested {formatDateTime(b.createdAt)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
