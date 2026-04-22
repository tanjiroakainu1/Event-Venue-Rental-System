export type BookingStatus = 'pending' | 'approved' | 'rejected'

export type Venue = {
  id: string
  name: string
  description: string
  capacity: number
  location: string
  basePrice: number
}

export type Booking = {
  id: string
  venueId: string
  venueName: string
  customerEmail: string
  customerName: string
  startAt: string
  endAt: string
  status: BookingStatus
  createdAt: string
}
