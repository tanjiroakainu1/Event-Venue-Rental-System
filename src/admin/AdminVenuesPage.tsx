import { useState, type FormEvent } from 'react'
import type { Venue } from '../types/rental'
import { useRental } from '../context/useRental'
import { PageHeading } from '../components/PageHeading'
import { Modal } from '../components/Modal'
import { fieldLabelClass, textInputClass } from '../components/formClasses'
import { formatCurrencyPesos } from '../lib/formatDates'

const emptyForm = {
  name: '',
  description: '',
  capacity: '',
  location: '',
  basePrice: '',
}

export function AdminVenuesPage() {
  const { venues, addVenue, updateVenue, deleteVenue } = useRental()
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<Venue | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [deleteTarget, setDeleteTarget] = useState<Venue | null>(null)

  function openAdd() {
    setEditing(null)
    setForm(emptyForm)
    setFormOpen(true)
  }

  function openEdit(v: Venue) {
    setEditing(v)
    setForm({
      name: v.name,
      description: v.description,
      capacity: String(v.capacity),
      location: v.location,
      basePrice: String(v.basePrice),
    })
    setFormOpen(true)
  }

  function closeForm() {
    setFormOpen(false)
    setEditing(null)
    setForm(emptyForm)
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const name = form.name.trim()
    if (!name) return
    const capacity = Math.max(1, Math.floor(Number(form.capacity) || 0))
    const basePrice = Math.max(0, Number(form.basePrice) || 0)
    const payload = {
      name,
      description: form.description.trim(),
      capacity,
      location: form.location.trim(),
      basePrice,
    }
    if (editing) updateVenue(editing.id, payload)
    else addVenue(payload)
    closeForm()
  }

  function confirmDelete() {
    if (deleteTarget) {
      deleteVenue(deleteTarget.id)
      setDeleteTarget(null)
    }
  }

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <PageHeading
            title="Venues"
            description="Create, update, or remove rental spaces. Deleting a venue also removes its booking requests."
          />
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="shrink-0 self-start rounded-xl bg-slate-700 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-slate-700/25 hover:bg-slate-600 sm:mt-1"
        >
          Add venue
        </button>
      </div>

      {venues.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 p-12 text-center dark:border-slate-600 dark:bg-slate-900/50">
          <p className="font-medium text-slate-700 dark:text-slate-300">No venues yet</p>
          <p className="mt-2 text-sm text-slate-500">Add your first venue to appear on the customer site.</p>
        </div>
      ) : (
        <ul className="mt-8 grid gap-4 lg:grid-cols-2">
          {venues.map((v) => (
            <li
              key={v.id}
              className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[var(--shadow-card)] dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-start sm:justify-between sm:gap-4"
            >
              <div className="min-w-0">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{v.name}</h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{v.description}</p>
                <dl className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-500">
                  <div>
                    <dt className="inline font-medium text-slate-600 dark:text-slate-400">Location: </dt>
                    <dd className="inline">{v.location || '—'}</dd>
                  </div>
                  <div>
                    <dt className="inline font-medium text-slate-600 dark:text-slate-400">Capacity: </dt>
                    <dd className="inline">{v.capacity} guests</dd>
                  </div>
                  <div>
                    <dt className="inline font-medium text-slate-600 dark:text-slate-400">From: </dt>
                    <dd className="inline font-semibold text-slate-700 dark:text-slate-300">
                      {formatCurrencyPesos(v.basePrice)}
                    </dd>
                  </div>
                </dl>
              </div>
              <div className="mt-4 flex w-full shrink-0 gap-2 sm:mt-0 sm:w-auto">
                <button
                  type="button"
                  onClick={() => openEdit(v)}
                  className="min-h-10 flex-1 rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 sm:min-h-0 sm:flex-none dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(v)}
                  className="min-h-10 flex-1 rounded-xl border border-red-200 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-50 sm:min-h-0 sm:flex-none dark:border-red-900/50 dark:text-red-400 dark:hover:bg-red-950/40"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <Modal open={formOpen} onClose={closeForm} title={editing ? 'Edit venue' : 'Add venue'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="v-name" className={fieldLabelClass}>
              Name
            </label>
            <input
              id="v-name"
              required
              className={textInputClass}
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            />
          </div>
          <div>
            <label htmlFor="v-desc" className={fieldLabelClass}>
              Description
            </label>
            <textarea
              id="v-desc"
              rows={3}
              className={textInputClass}
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="v-cap" className={fieldLabelClass}>
                Capacity (guests)
              </label>
              <input
                id="v-cap"
                type="number"
                min={1}
                required
                className={textInputClass}
                value={form.capacity}
                onChange={(e) => setForm((f) => ({ ...f, capacity: e.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="v-price" className={fieldLabelClass}>
                Base price (PHP)
              </label>
              <input
                id="v-price"
                type="number"
                min={0}
                step={1}
                required
                className={textInputClass}
                value={form.basePrice}
                onChange={(e) => setForm((f) => ({ ...f, basePrice: e.target.value }))}
              />
            </div>
          </div>
          <div>
            <label htmlFor="v-loc" className={fieldLabelClass}>
              Location
            </label>
            <input
              id="v-loc"
              className={textInputClass}
              value={form.location}
              onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
            />
          </div>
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
              {editing ? 'Save changes' : 'Create venue'}
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Delete venue"
      >
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Remove <strong className="text-slate-900 dark:text-white">{deleteTarget?.name}</strong>? Related bookings
          will be removed.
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
            Delete
          </button>
        </div>
      </Modal>
    </div>
  )
}
