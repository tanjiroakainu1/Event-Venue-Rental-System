import { useContext } from 'react'
import { RentalContext } from './rentalContext'

export function useRental() {
  const ctx = useContext(RentalContext)
  if (!ctx) throw new Error('useRental must be used within RentalProvider')
  return ctx
}
