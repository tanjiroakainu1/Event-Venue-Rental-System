import { createContext } from 'react'
import type { Booking, BookingStatus, Venue } from '../types/rental'

export type NewVenueInput = Omit<Venue, 'id'>

export type NewBookingInput = {
  venueId: string
  startAt: string
  endAt: string
  customerEmail: string
  customerName: string
}

export type RentalContextValue = {
  venues: Venue[]
  bookings: Booking[]
  addVenue: (input: NewVenueInput) => void
  updateVenue: (id: string, input: NewVenueInput) => void
  deleteVenue: (id: string) => void
  createBooking: (input: NewBookingInput) => { ok: true } | { ok: false; message: string }
  setBookingStatus: (bookingId: string, status: BookingStatus) => void
  purgeBookingsByCustomerEmail: (email: string) => void
  getVenue: (id: string) => Venue | undefined
}

export const RentalContext = createContext<RentalContextValue | null>(null)
