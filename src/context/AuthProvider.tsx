import { useCallback, useMemo, useState, type ReactNode } from 'react'
import type { AuthUser } from '../types/user'
import { ADMIN_EMAIL, STORAGE_SESSION } from '../lib/authConstants'
import { findCustomerByEmail, registerCustomer } from '../lib/customerStorage'
import { changeAdminPassword, changeCustomerPassword, getAdminPassword } from '../lib/passwordManager'
import { AuthContext } from './authContext'

function loadSession(): AuthUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_SESSION)
    if (!raw) return null
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return null
    const o = parsed as Record<string, unknown>
    if (typeof o.email !== 'string' || typeof o.role !== 'string') return null
    if (o.role !== 'admin' && o.role !== 'customer') return null
    const displayName = typeof o.displayName === 'string' ? o.displayName : o.email
    return { email: o.email, role: o.role, displayName }
  } catch {
    return null
  }
}

function persistSession(user: AuthUser | null) {
  if (!user) {
    localStorage.removeItem(STORAGE_SESSION)
    return
  }
  localStorage.setItem(STORAGE_SESSION, JSON.stringify(user))
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => loadSession())

  const login = useCallback((email: string, password: string): { ok: true } | { ok: false; message: string } => {
    const trimmed = email.trim()
    const normalized = trimmed.toLowerCase()

    if (normalized === ADMIN_EMAIL.toLowerCase()) {
      if (password !== getAdminPassword()) {
        return { ok: false, message: 'Invalid email or password.' }
      }
      const next: AuthUser = {
        email: ADMIN_EMAIL,
        role: 'admin',
        displayName: 'Venue Admin',
      }
      setUser(next)
      persistSession(next)
      return { ok: true }
    }

    const customer = findCustomerByEmail(trimmed)
    if (!customer || customer.password !== password) {
      return { ok: false, message: 'Invalid email or password.' }
    }
    const next: AuthUser = {
      email: customer.email,
      role: 'customer',
      displayName: customer.displayName,
    }
    setUser(next)
    persistSession(next)
    return { ok: true }
  }, [])

  const changePassword = useCallback(
    (currentPassword: string, nextPassword: string): { ok: true } | { ok: false; message: string } => {
      if (!user) return { ok: false, message: 'Not signed in.' }
      if (user.role === 'admin') {
        return changeAdminPassword(currentPassword, nextPassword)
      }
      return changeCustomerPassword(user.email, currentPassword, nextPassword)
    },
    [user],
  )

  const registerCustomerAccount = useCallback(
    (
      email: string,
      password: string,
      displayName: string,
    ): { ok: true } | { ok: false; message: string } => {
      const trimmed = email.trim()
      const normalized = trimmed.toLowerCase()

      if (normalized === ADMIN_EMAIL.toLowerCase()) {
        return {
          ok: false,
          message: 'This email is reserved for administrators. Please use a different email.',
        }
      }

      if (password.length < 6) {
        return { ok: false, message: 'Password must be at least 6 characters.' }
      }

      const name = displayName.trim() || (trimmed.split('@')[0] ?? 'Customer')
      const result = registerCustomer({
        email: trimmed,
        password,
        displayName: name,
      })
      if (!result.ok) return result

      const next: AuthUser = {
        email: findCustomerByEmail(trimmed)!.email,
        role: 'customer',
        displayName: name,
      }
      setUser(next)
      persistSession(next)
      return { ok: true }
    },
    [],
  )

  const logout = useCallback(() => {
    setUser(null)
    persistSession(null)
  }, [])

  const value = useMemo(
    () => ({ user, login, registerCustomerAccount, changePassword, logout }),
    [user, login, registerCustomerAccount, changePassword, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
