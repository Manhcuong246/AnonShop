import { NextResponse } from 'next/server'
import { hashPassword } from '../../../../lib/auth'
import { findByEmail, createUser, toSafeUser } from '../../../../lib/users'
import { checkRateLimit, getClientIdentifier } from '../../../../lib/rate-limit'

const EMAIL_MAX = 254
const PASSWORD_MIN = 8
const PASSWORD_MAX = 128

export async function POST(request) {
  const clientId = getClientIdentifier(request)
  const rate = checkRateLimit(`auth:register:${clientId}`)
  if (!rate.allowed) {
    return NextResponse.json(
      { error: 'Too many attempts. Try again later.' },
      { status: 429 }
    )
  }

  try {
    const body = await request.json()
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
    const password = typeof body.password === 'string' ? body.password : ''
    const confirmPassword = typeof body.confirmPassword === 'string' ? body.confirmPassword : ''
    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : ''
    const phone = typeof body.phone === 'string' ? body.phone.trim() : ''
    const address = body.address && typeof body.address === 'object' ? body.address : {}

    if (!email || email.length > EMAIL_MAX) {
      return NextResponse.json({ error: 'Invalid email.' }, { status: 400 })
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Invalid email format.' }, { status: 400 })
    }
    if (password.length < PASSWORD_MIN || password.length > PASSWORD_MAX) {
      return NextResponse.json(
        { error: `Password must be ${PASSWORD_MIN}-${PASSWORD_MAX} characters.` },
        { status: 400 }
      )
    }
    if (password !== confirmPassword) {
      return NextResponse.json({ error: 'Passwords do not match.' }, { status: 400 })
    }

    if (findByEmail(email)) {
      return NextResponse.json({ error: 'An account with this email already exists.' }, { status: 409 })
    }

    const passwordHash = await hashPassword(password)
    const user = createUser({
      email,
      passwordHash,
      fullName,
      phone,
      address,
    })
    if (!user) {
      return NextResponse.json({ error: 'Registration failed.' }, { status: 500 })
    }

    return NextResponse.json({ user: toSafeUser(user), message: 'Account created.' }, { status: 201 })
  } catch (e) {
    console.error('Register error:', e)
    return NextResponse.json({ error: 'Registration failed. Please try again.' }, { status: 500 })
  }
}
