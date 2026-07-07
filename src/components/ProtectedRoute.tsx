import { Navigate } from 'react-router-dom'
import { getUsername } from '../utils/username'

interface ProtectedRouteProps {
  children: React.ReactNode
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const username = getUsername()

  if (!username) {
    return <Navigate to="/" replace />
  }

  return children
}
