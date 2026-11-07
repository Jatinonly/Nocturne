import { Navigate, useLocation, useSearchParams } from 'react-router-dom'
import { getRedirectPathForRole } from '@/lib/navigation'
import { useAuthStore } from '@/store/authStore'

/**
 * Requires the user to be signed in.
 * Optionally restricts access to specific roles (e.g. `allowedRoles={['admin']}`).
 */
export function ProtectedRoute({ children, allowedRoles }) {
  const user = useAuthStore((state) => state.user)
  const location = useLocation()

  if (!user) {
    const redirect = encodeURIComponent(location.pathname + location.search)
    return <Navigate to={`/login?redirect=${redirect}`} replace />
  }

  if (allowedRoles && !allowedRoles.includes(user.role ?? 'customer')) {
    // Redirect to the appropriate home base for their actual role
    const fallbackPath = user.role === 'admin' ? '/admin' : '/'
    return <Navigate to={fallbackPath} replace />
  }

  return children
}

/** Route guard specifically requiring the 'admin' role. */
export function AdminRoute({ children }) {
  return <ProtectedRoute allowedRoles={['admin']}>{children}</ProtectedRoute>
}

/**
 * Keeps signed-in users away from the login / signup screens.
 * Redirects authenticated users based on their role:
 * - Admin users go to `/admin` (or requested `/admin/*` path).
 * - Customers go to `/` (or requested path).
 */
export function GuestRoute({ children }) {
  const user = useAuthStore((state) => state.user)
  const [params] = useSearchParams()

  if (user) {
    const destination = getRedirectPathForRole(user.role ?? 'customer', params.get('redirect'))
    return <Navigate to={destination} replace />
  }

  return children
}
