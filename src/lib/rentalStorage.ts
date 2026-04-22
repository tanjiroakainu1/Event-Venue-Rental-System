import type { Booking, BookingStatus, Venue } from '../types/rental'
import { STORAGE_BOOKINGS, STORAGE_VENUES } from './rentalConstants'

function isVenue(v: unknown): v is Venue {
  if (v === null || typeof v !== 'object') return false
  const o = v as Record<string, unknown>
  return (
    typeof o.id === 'string' &&
    typeof o.name === 'string' &&
    typeof o.description === 'string' &&
    typeof o.capacity === 'number' &&
    typeof o.location === 'string' &&
    typeof o.basePrice === 'number'
  )
}

function isBooking(v: unknown): v is Booking {
  if (v === null || typeof v !== 'object') return false
  const o = v as Record<string, unknown>
  return (
    typeof o.id === 'string' &&
    typeof o.venueId === 'string' &&
    typeof o.venueName === 'string' &&
    typeof o.customerEmail === 'string' &&
    typeof o.customerName === 'string' &&
    typeof o.startAt === 'string' &&
    typeof o.endAt === 'string' &&
    (o.status === 'pending' || o.status === 'approved' || o.status === 'rejected') &&
    typeof o.createdAt === 'string'
  )
}

function defaultVenues(): Venue[] {
  return [
    {
      id: 'venue-seed-riverside',
      name: 'Riverside Hall',
      description: 'Floor-to-ceiling light, optional catering kitchen.',
      capacity: 180,
      location: 'Waterfront district',
      basePrice: 2400,
    },
    {
      id: 'venue-seed-loft',
      name: 'Downtown Loft',
      description: 'Exposed brick, AV included, late-night friendly.',
      capacity: 95,
      location: 'City center',
      basePrice: 1800,
    },
    {
      id: 'venue-seed-garden',
      name: 'Garden Pavilion',
      description: 'Tented lawn with backup indoor space.',
      capacity: 220,
      location: 'North gardens',
      basePrice: 3200,
    },
  ]
}

export function readVenuesFromStorage(): Venue[] {
  try {
    const raw = localStorage.getItem(STORAGE_VENUES)
    if (raw === null) {
      const seeded = defaultVenues()
      localStorage.setItem(STORAGE_VENUES, JSON.stringify(seeded))
      return seeded
    }
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return defaultVenues()
    return parsed.filter(isVenue)
  } catch {
    return defaultVenues()
  }
}

export function writeVenuesToStorage(venues: Venue[]) {
  localStorage.setItem(STORAGE_VENUES, JSON.stringify(venues))
}

export function readBookingsFromStorage(): Booking[] {
  try {
    const raw = localStorage.getItem(STORAGE_BOOKINGS)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(isBooking)
  } catch {
    return []
  }
}

export function writeBookingsToStorage(bookings: Booking[]) {
  localStorage.setItem(STORAGE_BOOKINGS, JSON.stringify(bookings))
}

export function setBookingStatusInStorage(bookingId: string, status: BookingStatus): Booking[] {
  const list = readBookingsFromStorage()
  const next = list.map((b) => (b.id === bookingId ? { ...b, status } : b))
  writeBookingsToStorage(next)
  return next
}
