import { ADMIN_EMAIL, ADMIN_PASSWORD, STORAGE_ADMIN_PASSWORD } from './authConstants'
import { findCustomerByEmail, updateCustomerByEmail } from './customerStorage'

export function getAdminPassword() {
  const stored = localStorage.getItem(STORAGE_ADMIN_PASSWORD)
  if (stored && stored.length >= 6) return stored
  localStorage.setItem(STORAGE_ADMIN_PASSWORD, ADMIN_PASSWORD)
  return ADMIN_PASSWORD
}

export function changeAdminPassword(
  currentPassword: string,
  nextPassword: string,
): { ok: true } | { ok: false; message: string } {
  if (currentPassword !== getAdminPassword()) {
    return { ok: false, message: 'Current password is incorrect.' }
  }
  if (nextPassword.length < 6) {
    return { ok: false, message: 'New password must be at least 6 characters.' }
  }
  localStorage.setItem(STORAGE_ADMIN_PASSWORD, nextPassword)
  return { ok: true }
}

export function changeCustomerPassword(
  email: string,
  currentPassword: string,
  nextPassword: string,
): { ok: true } | { ok: false; message: string } {
  const customer = findCustomerByEmail(email)
  if (!customer) return { ok: false, message: 'Customer account not found.' }
  if (customer.password !== currentPassword) {
    return { ok: false, message: 'Current password is incorrect.' }
  }
  return updateCustomerByEmail(email, { password: nextPassword })
}

export function adminQuickCredentials() {
  return {
    email: ADMIN_EMAIL,
    password: getAdminPassword(),
  }
}
