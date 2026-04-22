import { ADMIN_EMAIL, STORAGE_ADMIN_PROFILE_ID } from './authConstants'

export type SystemProfile = {
  id: string
  role: 'admin' | 'customer'
  email: string
  displayName: string
}

function randomUserId() {
  return `USR-${crypto.randomUUID().slice(0, 8).toUpperCase()}`
}

export function createRandomUserId() {
  return randomUserId()
}

export function getAdminSystemProfile(): SystemProfile {
  let id = localStorage.getItem(STORAGE_ADMIN_PROFILE_ID)
  if (!id) {
    id = randomUserId()
    localStorage.setItem(STORAGE_ADMIN_PROFILE_ID, id)
  }
  return {
    id,
    role: 'admin',
    email: ADMIN_EMAIL,
    displayName: 'Venue Admin',
  }
}
