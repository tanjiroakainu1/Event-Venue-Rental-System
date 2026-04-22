export type UserRole = 'admin' | 'customer'

export type AuthUser = {
  email: string
  role: UserRole
  displayName: string
}

export type StoredCustomer = {
  id: string
  email: string
  password: string
  displayName: string
}
