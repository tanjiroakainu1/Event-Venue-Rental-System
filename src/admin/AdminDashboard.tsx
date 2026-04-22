import { Link } from 'react-router-dom'
import { useRental } from '../context/useRental'
import { PageHeading } from '../components/PageHeading'
import { listCustomers } from '../lib/customerStorage'

export function AdminDashboard() {
  const { venues, bookings } = useRental()
  const pending = bookings.filter((b) => b.status === 'pending').length
  const customers = listCustomers()

  const stats = [
    {
      label: 'Active venues',
      value: String(venues.length),
      hint: 'Manage listings and pricing under Venues.',
      bar: 'from-slate-600 to-zinc-600',
      link: '/admin/venues',
      linkLabel: 'Open venues',
    },
    {
      label: 'Pending bookings',
      value: String(pending),
      hint: 'Approve or reject customer rental requests.',
      bar: 'from-slate-500 to-slate-700',
      link: '/admin/bookings',
      linkLabel: 'Review bookings',
    },
    {
      label: 'Registered users',
      value: String(customers.length),
      hint: 'Manage customer accounts in User management.',
      bar: 'from-slate-600 to-purple-700',
      link: '/admin/users',
      linkLabel: 'Open users',
    },
    {
      label: 'All requests',
      value: String(bookings.length),
      hint: 'Includes approved and rejected history.',
      bar: 'from-slate-700 to-slate-700',
      link: '/admin/bookings',
      linkLabel: 'View all',
    },
  ] as const

  return (
    <div>
      <PageHeading
        title="Dashboard"
        description="Live counts from your local demo store. Venues and bookings sync across admin and customer views."
      />
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
        {stats.map((card) => (
          <article
            key={card.label}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[var(--shadow-card)] dark:border-slate-800 dark:bg-slate-900"
          >
            <div className={`h-1 bg-gradient-to-r ${card.bar}`} aria-hidden />
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <p className="text-xs font-medium text-slate-500 sm:text-sm dark:text-slate-400">{card.label}</p>
              <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 tabular-nums sm:mt-3 sm:text-4xl dark:text-white">
                {card.value}
              </p>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-500 sm:mt-3">
                {card.hint}
              </p>
              <Link
                to={card.link}
                className="mt-4 inline-flex text-sm font-semibold text-slate-700 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-400"
              >
                {card.linkLabel} →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
