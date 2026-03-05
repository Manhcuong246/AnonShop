/**
 * In-memory user store (demo).
 * Production: replace with DB (e.g. PostgreSQL, MongoDB).
 */

const usersByEmail = new Map()

export function findByEmail(email) {
  const normalized = String(email).trim().toLowerCase()
  return usersByEmail.get(normalized) ?? null
}

export function createUser({ email, passwordHash, fullName = '', phone = '', address = {} }) {
  const normalized = String(email).trim().toLowerCase()
  if (usersByEmail.has(normalized)) {
    return null
  }
  const user = {
    id: `user_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
    email: normalized,
    passwordHash,
    fullName: String(fullName).slice(0, 200),
    phone: String(phone).slice(0, 20),
    address: {
      line1: String(address.line1 ?? '').slice(0, 200),
      line2: String(address.line2 ?? '').slice(0, 200),
      ward: String(address.ward ?? '').slice(0, 100),
      district: String(address.district ?? '').slice(0, 100),
      city: String(address.city ?? '').slice(0, 100),
      postalCode: String(address.postalCode ?? '').slice(0, 20),
    },
    createdAt: new Date().toISOString(),
  }
  usersByEmail.set(normalized, user)
  return user
}

export function toSafeUser(user) {
  if (!user) return null
  const { passwordHash, ...rest } = user
  return rest
}
