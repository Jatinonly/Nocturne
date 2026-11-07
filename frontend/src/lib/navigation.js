/** Only allows same-origin relative paths, to avoid open redirects. */
export function safeRedirect(value, fallback = '/') {
  return value && value.startsWith('/') && !value.startsWith('//') ? value : fallback
}

/**
 * Determines the post-login or route guard redirect path based on user role.
 * - Admin users navigate to `/admin` (or requested `/admin/*` path).
 * - Customer users navigate to `/` (or requested customer path, e.g. `/checkout`).
 */
export function getRedirectPathForRole(role, requestedRedirect) {
  if (requestedRedirect && requestedRedirect.startsWith('/') && !requestedRedirect.startsWith('//')) {
    if (role === 'admin' && !requestedRedirect.startsWith('/admin')) {
      return '/admin'
    }
    if (role === 'customer' && requestedRedirect.startsWith('/admin')) {
      return '/'
    }
    return requestedRedirect
  }
  return role === 'admin' ? '/admin' : '/'
}
