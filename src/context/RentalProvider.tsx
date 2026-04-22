import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { BookingStatus } from '../types/rental'
import {
  readBookingsFromStorage,
  readVenuesFromStorage,
  writeBookingsToStorage,
  writeVenuesToStorage,
} from '../lib/rentalStorage'
import { RentalContext, type NewBookingInput, type NewVenueInput } from './rentalContext'

function newId() {
  return crypto.randomUUID()
}

export function RentalProvider({ children }: { children: ReactNode }) {
  const [venues, setVenues] = useState(() => readVenuesFromStorage())
  const [bookings, setBookings] = useState(() => readBookingsFromStorage())
  const venuesRef = useRef(venues)
  useEffect(() => {
    venuesRef.current = venues
  }, [venues])

  const addVenue = useCallback((input: NewVenueInput) => {
    setVenues((prev) => {
      const next = [...prev, { ...input, id: newId() }]
      writeVenuesToStorage(next)
      return next
    })
  }, [])

  const updateVenue = useCallback((id: string, input: NewVenueInput) => {
    setVenues((prev) => {
      const next = prev.map((v) => (v.id === id ? { ...input, id } : v))
      writeVenuesToStorage(next)
      return next
    })
  }, [])

  const deleteVenue = useCallback((id: string) => {
    setVenues((prev) => {
      const next = prev.filter((v) => v.id !== id)
      writeVenuesToStorage(next)
      return next
    })
    setBookings((prev) => {
      const next = prev.filter((b) => b.venueId !== id)
      writeBookingsToStorage(next)
      return next
    })
  }, [])

  const getVenue = useCallback((id: string) => venues.find((v) => v.id === id), [venues])

  const createBooking = useCallback((input: NewBookingInput): { ok: true } | { ok: false; message: string } => {
    const venue = venuesRef.current.find((v) => v.id === input.venueId)
    if (!venue) return { ok: false, message: 'Venue is no longer available.' }

    const start = new Date(input.startAt)
    const end = new Date(input.endAt)
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
      return { ok: false, message: 'Please choose valid start and end times.' }
    }
    if (end.getTime() <= start.getTime()) {
      return { ok: false, message: 'End must be after start.' }
    }

    const row = {
      id: newId(),
      venueId: venue.id,
      venueName: venue.name,
      customerEmail: input.customerEmail.trim().toLowerCase(),
      customerName: input.customerName.trim(),
      startAt: start.toISOString(),
      endAt: end.toISOString(),
      status: 'pending' as const,
      createdAt: new Date().toISOString(),
    }

    setBookings((prev) => {
      const next = [...prev, row]
      writeBookingsToStorage(next)
      return next
    })
    return { ok: true }
  }, [])

  const setBookingStatus = useCallback((bookingId: string, status: BookingStatus) => {
    setBookings((prev) => {
      const next = prev.map((b) => (b.id === bookingId ? { ...b, status } : b))
      writeBookingsToStorage(next)
      return next
    })
  }, [])

  const purgeBookingsByCustomerEmail = useCallback((email: string) => {
    const normalized = email.trim().toLowerCase()
    setBookings((prev) => {
      const next = prev.filter((b) => b.customerEmail.toLowerCase() !== normalized)
      writeBookingsToStorage(next)
      return next
    })
  }, [])

  const value = useMemo(
    () => ({
      venues,
      bookings,
      addVenue,
      updateVenue,
      deleteVenue,
      createBooking,
      setBookingStatus,
      purgeBookingsByCustomerEmail,
      getVenue,
    }),
    [
      venues,
      bookings,
      addVenue,
      updateVenue,
      deleteVenue,
      createBooking,
      setBookingStatus,
      purgeBookingsByCustomerEmail,
      getVenue,
    ],
  )

  return <RentalContext.Provider value={value}>{children}</RentalContext.Provider>
}
