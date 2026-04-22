import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { Venue } from '../types/rental'
import { useRental } from '../context/useRental'
import { PageHeading } from '../components/PageHeading'
import { formatCurrencyPesos } from '../lib/formatDates'
import { BookVenueModal } from './BookVenueModal'

const gradients = [
  'from-slate-600/90 to-slate-700/90',
  'from-slate-600/90 to-slate-700/90',
  'from-slate-600/85 to-slate-800/85',
] as const

export function CustomerHome() {
  const navigate = useNavigate()
  const { venues } = useRental()
  const [bookingVenue, setBookingVenue] = useState<Venue | null>(null)

  return (
    <div>
      <PageHeading
        title="Browse venues"
        description="Every listing comes from the admin catalog. Request a rental with your preferred start and end date-time; track status under My bookings."
      />

      {venues.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 p-12 text-center dark:border-slate-600 dark:bg-slate-900/50">
          <p className="font-medium text-slate-700 dark:text-slate-300">No venues available</p>
          <p className="mt-2 text-sm text-slate-500">Check back after an administrator adds spaces.</p>
        </div>
      ) : (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {venues.map((v, i) => (
            <li
              key={v.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[var(--shadow-card)] transition hover:-translate-y-0.5 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
            >
              <div className={`relative h-32 bg-gradient-to-br ${gradients[i % gradients.length]} p-5`}>
                <p className="text-xs font-semibold uppercase tracking-wider text-white/90">Available</p>
                <p className="mt-1 text-lg font-semibold text-white">{v.name}</p>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-medium text-slate-800 dark:text-slate-500">
                  Up to {v.capacity} guests · {v.location || 'Location TBD'}
                </p>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{v.description}</p>
                <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 min-[400px]:flex-row min-[400px]:items-center min-[400px]:justify-between dark:border-slate-800">
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">
                    From {formatCurrencyPesos(v.basePrice)}
                  </span>
                  <button
                    type="button"
                    onClick={() => setBookingVenue(v)}
                    className="min-h-11 w-full rounded-xl bg-slate-700 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-slate-700/20 transition hover:bg-slate-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-600 min-[400px]:min-h-0 min-[400px]:w-auto"
                  >
                    Book rental
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <BookVenueModal
        key={bookingVenue?.id ?? 'closed'}
        venue={bookingVenue}
        open={!!bookingVenue}
        onClose={() => setBookingVenue(null)}
        onBooked={() => navigate('/customer/bookings')}
      />
    </div>
  )
}
