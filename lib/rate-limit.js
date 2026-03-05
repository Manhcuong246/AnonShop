/**
 * In-memory rate limiter by identifier (e.g. IP).
 * Production: use Redis or similar for multi-instance.
 */

const store = new Map()
const WINDOW_MS = 60 * 1000 // 1 minute
const MAX_REQUESTS = 10

function getWindowKey(id) {
  const now = Date.now()
  const windowStart = Math.floor(now / WINDOW_MS) * WINDOW_MS
  return `${id}:${windowStart}`
}

export function checkRateLimit(identifier) {
  const key = getWindowKey(identifier)
  const entry = store.get(key)
  const now = Date.now()
  if (!entry) {
    store.set(key, { count: 1, firstAt: now })
    return { allowed: true, remaining: MAX_REQUESTS - 1 }
  }
  if (now - entry.firstAt > WINDOW_MS) {
    store.set(key, { count: 1, firstAt: now })
    return { allowed: true, remaining: MAX_REQUESTS - 1 }
  }
  entry.count += 1
  if (entry.count > MAX_REQUESTS) {
    return { allowed: false, remaining: 0 }
  }
  return { allowed: true, remaining: MAX_REQUESTS - entry.count }
}

export function getClientIdentifier(request) {
  const forwarded = request.headers.get('x-forwarded-for')
  const realIp = request.headers.get('x-real-ip')
  if (forwarded) return forwarded.split(',')[0].trim()
  if (realIp) return realIp
  return '127.0.0.1'
}
