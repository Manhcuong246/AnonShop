import { NextResponse } from 'next/server'
import { verifyPassword, createToken } from '../../../../lib/auth'
import { findByEmail, toSafeUser } from '../../../../lib/users'
import { checkRateLimit, getClientIdentifier } from '../../../../lib/rate-limit'

const COOKIE_NAME = 'session'
const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/',
  maxAge: 60 * 60 * 24 * 7, // 7 days
}

export async function POST(request) {
  const clientId = getClientIdentifier(request)
  const rate = checkRateLimit(`auth:login:${clientId}`)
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

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required.' }, { status: 400 })
    }

    const user = findByEmail(email)
    if (!user) {
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 })
    }

    const valid = await verifyPassword(password, user.passwordHash)
    if (!valid) {
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 })
    }

    const token = await createToken({ sub: user.id, email: user.email })
    const res = NextResponse.json({ user: toSafeUser(user), message: 'Logged in.' })
    res.cookies.set(COOKIE_NAME, token, COOKIE_OPTIONS)
    return res
  } catch (e) {
    console.error('Login error:', e)
    return NextResponse.json({ error: 'Login failed. Please try again.' }, { status: 500 })
  }
}
