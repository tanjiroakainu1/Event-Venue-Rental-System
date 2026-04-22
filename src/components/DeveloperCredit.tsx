import { DEVELOPER_NAME, SITE_NAME } from '../lib/siteMeta'

/** Prominent credit for the marketing home page (dark background) */
export function DeveloperCreditHome() {
  return (
    <div className="mt-8 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.02] p-5 backdrop-blur-sm sm:mt-10 sm:p-6">
      <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-slate-500">Developer</p>
      <p className="mt-2 text-lg font-semibold tracking-tight text-white sm:text-xl">{DEVELOPER_NAME}</p>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-400">
        Built and maintained for {SITE_NAME} — venue operations, bookings, and a smooth experience for admins and
        customers.
      </p>
      <div className="mt-4 h-px max-w-xs bg-gradient-to-r from-slate-500/80 to-transparent" aria-hidden />
    </div>
  )
}

/** Compact credit for app footers (light / dashboard shell) */
export function DeveloperCreditFooter() {
  return (
    <span className="inline-flex flex-col items-center gap-0.5 sm:inline sm:flex-row sm:items-baseline sm:gap-1.5">
      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
        Developer
      </span>
      <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">{DEVELOPER_NAME}</span>
    </span>
  )
}

/** Subtle line for auth and secondary areas */
export function DeveloperCreditMuted() {
  return (
    <p className="text-center text-[11px] text-slate-500 dark:text-slate-500">
      <span className="font-medium text-slate-600 dark:text-slate-400">{SITE_NAME}</span>
      <span className="mx-1.5 text-slate-300 dark:text-slate-600" aria-hidden>
        ·
      </span>
      <span className="text-slate-500">Developer </span>
      <span className="font-semibold text-slate-700 dark:text-slate-300">{DEVELOPER_NAME}</span>
    </p>
  )
}
