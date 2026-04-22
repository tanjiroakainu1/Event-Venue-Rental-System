import type { StoredCustomer } from '../types/user'
import { DEFAULT_CUSTOMER_EMAIL, DEFAULT_CUSTOMER_PASSWORD, STORAGE_CUSTOMERS } from './authConstants'
import { createRandomUserId } from './systemProfiles'

function readCustomers(): StoredCustomer[] {
  try {
    const raw = localStorage.getItem(STORAGE_CUSTOMERS)
    if (!raw) return seedDefaultCustomers([])
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return seedDefaultCustomers([])
    const hydrated = parsed.map(normalizeCustomer).filter((c): c is StoredCustomer => c !== null)
    return seedDefaultCustomers(hydrated)
  } catch {
    return seedDefaultCustomers([])
  }
}

function isStoredCustomer(v: unknown): v is StoredCustomer {
  if (v === null || typeof v !== 'object') return false
  const o = v as Record<string, unknown>
  return (
    typeof o.id === 'string' &&
    typeof o.email === 'string' &&
    typeof o.password === 'string' &&
    typeof o.displayName === 'string'
  )
}

function normalizeCustomer(v: unknown): StoredCustomer | null {
  if (isStoredCustomer(v)) return v
  if (v === null || typeof v !== 'object') return null
  const o = v as Record<string, unknown>
  if (typeof o.email !== 'string' || typeof o.password !== 'string' || typeof o.displayName !== 'string') {
    return null
  }
  // Backward compatibility for older customer rows without id.
  return {
    id: createRandomUserId(),
    email: o.email,
    password: o.password,
    displayName: o.displayName,
  }
}

function writeCustomers(list: StoredCustomer[]) {
  localStorage.setItem(STORAGE_CUSTOMERS, JSON.stringify(list))
}

function seedDefaultCustomers(list: StoredCustomer[]): StoredCustomer[] {
  const hasDefault = list.some((c) => c.email.toLowerCase() === DEFAULT_CUSTOMER_EMAIL.toLowerCase())
  if (hasDefault) {
    writeCustomers(list)
    return list
  }
  const seeded = [
    ...list,
    {
      id: createRandomUserId(),
      email: DEFAULT_CUSTOMER_EMAIL,
      password: DEFAULT_CUSTOMER_PASSWORD,
      displayName: 'Default Customer',
    },
  ]
  writeCustomers(seeded)
  return seeded
}

export function listCustomers(): StoredCustomer[] {
  return readCustomers()
}

export function findCustomerByEmail(email: string): StoredCustomer | undefined {
  const normalized = email.trim().toLowerCase()
  return readCustomers().find((c) => c.email.toLowerCase() === normalized)
}

export function registerCustomer(entry: Omit<StoredCustomer, 'id'>): { ok: true } | { ok: false; message: string } {
  const normalized = entry.email.trim().toLowerCase()
  if (findCustomerByEmail(normalized)) {
    return { ok: false, message: 'An account with this email already exists.' }
  }
  const list = readCustomers()
  list.push({
    id: createRandomUserId(),
    ...entry,
    email: normalized,
  })
  writeCustomers(list)
  return { ok: true }
}

export function createCustomerByAdmin(
  entry: Omit<StoredCustomer, 'id'>,
): { ok: true } | { ok: false; message: string } {
  if (entry.password.length < 6) {
    return { ok: false, message: 'Password must be at least 6 characters.' }
  }
  return registerCustomer(entry)
}

export function updateCustomerByEmail(
  email: string,
  updates: { displayName?: string; password?: string },
): { ok: true } | { ok: false; message: string } {
  const normalized = email.trim().toLowerCase()
  const list = readCustomers()
  const index = list.findIndex((c) => c.email.toLowerCase() === normalized)
  if (index === -1) {
    return { ok: false, message: 'Customer account not found.' }
  }

  const nextName = updates.displayName?.trim() ?? list[index].displayName
  const nextPassword = updates.password ?? list[index].password
  if (nextPassword.length < 6) {
    return { ok: false, message: 'Password must be at least 6 characters.' }
  }

  list[index] = {
    ...list[index],
    displayName: nextName || list[index].displayName,
    password: nextPassword,
  }
  writeCustomers(list)
  return { ok: true }
}

export function deleteCustomerByEmail(email: string): boolean {
  const normalized = email.trim().toLowerCase()
  const list = readCustomers()
  const next = list.filter((c) => c.email.toLowerCase() !== normalized)
  if (next.length === list.length) return false
  writeCustomers(next)
  return true
}
