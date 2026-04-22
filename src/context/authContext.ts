import { createContext } from 'react'
import type { AuthUser } from '../types/user'

export type AuthContextValue = {
  user: AuthUser | null
  login: (email: string, password: string) => { ok: true } | { ok: false; message: string }
  registerCustomerAccount: (
    email: string,
    password: string,
    displayName: string,
  ) => { ok: true } | { ok: false; message: string }
  changePassword: (
    currentPassword: string,
    nextPassword: string,
  ) => { ok: true } | { ok: false; message: string }
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)
