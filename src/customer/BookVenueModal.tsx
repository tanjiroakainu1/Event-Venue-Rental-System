import { useState, type FormEvent } from 'react'
import type { Venue } from '../types/rental'
import { useAuth } from '../context/useAuth'
import { useRental } from '../context/useRental'
import { Modal } from '../components/Modal'
import { fieldLabelClass, textInputEmeraldClass } from '../components/formClasses'
import { formatCurrencyPesos, toDatetimeLocalValue } from '../lib/formatDates'

function defaultDateRange() {
  const s = new Date()
  s.setDate(s.getDate() + 1)
  s.setHours(10, 0, 0, 0)
  const e = new Date(s)
  e.setHours(18, 0, 0, 0)
  return { start: toDatetimeLocalValue(s), end: toDatetimeLocalValue(e) }
}

type BookVenueModalProps = {
  venue: Venue | null
  open: boolean
  onClose: () => void
  onBooked: () => void
}

export function BookVenueModal({ venue, open, onClose, onBooked }: BookVenueModalProps) {
  const { user } = useAuth()
  const { createBooking } = useRental()
  const [fields, setFields] = useState(() => defaultDateRange())
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    if (!user || !venue) return
    const result = createBooking({
      venueId: venue.id,
      startAt: fields.start,
      endAt: fields.end,
      customerEmail: user.email,
      customerName: user.displayName,
    })
    if (!result.ok) {
      setError(result.message)
      return
    }
    onBooked()
    onClose()
  }

  if (!venue) return null

  return (
    <Modal open={open} onClose={onClose} title={`Rent · ${venue.name}`}>
      <p className="text-sm text-slate-600 dark:text-slate-400">
        Choose your rental window (local date &amp; time). The admin team will approve or reject your request.
      </p>
      <dl className="mt-4 flex flex-wrap gap-4 rounded-xl bg-slate-50 px-4 py-3 text-xs dark:bg-slate-800/80">
        <div>
          <dt className="font-medium text-slate-500">From</dt>
          <dd className="font-semibold text-slate-900 dark:text-white">{formatCurrencyPesos(venue.basePrice)}</dd>
        </div>
        <div>
          <dt className="font-medium text-slate-500">Capacity</dt>
          <dd className="font-semibold text-slate-900 dark:text-white">{venue.capacity} guests</dd>
        </div>
        <div>
          <dt className="font-medium text-slate-500">Location</dt>
          <dd className="font-semibold text-slate-900 dark:text-white">{venue.location || '—'}</dd>
        </div>
      </dl>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label htmlFor="book-start" className={fieldLabelClass}>
            Start — date &amp; time
          </label>
          <input
            id="book-start"
            type="datetime-local"
            required
            className={textInputEmeraldClass}
            value={fields.start}
            onChange={(e) => setFields((f) => ({ ...f, start: e.target.value }))}
          />
        </div>
        <div>
          <label htmlFor="book-end" className={fieldLabelClass}>
            End — date &amp; time
          </label>
          <input
            id="book-end"
            type="datetime-local"
            required
            className={textInputEmeraldClass}
            value={fields.end}
            onChange={(e) => setFields((f) => ({ ...f, end: e.target.value }))}
          />
        </div>

        {error && (
          <p
            className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-200"
            role="alert"
          >
            {error}
          </p>
        )}

        <div className="flex flex-wrap justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-xl bg-slate-700 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-slate-700/20 hover:bg-slate-600"
          >
            Submit rental request
          </button>
        </div>
      </form>
    </Modal>
  )
}
