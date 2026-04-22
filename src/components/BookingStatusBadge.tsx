import type { BookingStatus } from '../types/rental'

const styles: Record<BookingStatus, string> = {
  pending:
    'bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-200 ring-1 ring-amber-500/20',
  approved:
    'bg-slate-200 text-slate-900 dark:bg-slate-950/60 dark:text-slate-300 ring-1 ring-slate-600/20',
  rejected: 'bg-red-100 text-red-900 dark:bg-red-950/60 dark:text-red-200 ring-1 ring-red-500/20',
}

export function BookingStatusBadge({ status }: { status: BookingStatus }) {
  return (
    <span
      className={`inline-flex shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${styles[status]}`}
    >
      {status}
    </span>
  )
}
