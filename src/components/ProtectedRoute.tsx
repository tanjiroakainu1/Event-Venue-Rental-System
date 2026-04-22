import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import type { UserRole } from '../types/user'
import { useAuth } from '../context/useAuth'

type ProtectedRouteProps = {
  role: UserRole
  children: ReactNode
}

export function ProtectedRoute({ role, children }: ProtectedRouteProps) {
  const { user } = useAuth()
  const location = useLocation()

  if (!user) {
    return <Navigate to="/auth" replace state={{ from: location.pathname }} />
  }

  if (user.role !== role) {
    const fallback = user.role === 'admin' ? '/admin' : '/customer'
    return <Navigate to={fallback} replace />
  }

  return <>{children}</>
}
