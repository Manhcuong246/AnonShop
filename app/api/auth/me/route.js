import { NextResponse } from 'next/server'
import { verifyToken } from '../../../../lib/auth'
import { findByEmail, toSafeUser } from '../../../../lib/users'

const COOKIE_NAME = 'session'

export async function GET(request) {
  try {
    const token = request.cookies.get(COOKIE_NAME)?.value
    if (!token) {
      return NextResponse.json({ user: null }, { status: 200 })
    }
    const payload = await verifyToken(token)
    const email = payload.email
    if (!email) {
      return NextResponse.json({ user: null }, { status: 200 })
    }
    const user = findByEmail(email)
    if (!user) {
      return NextResponse.json({ user: null }, { status: 200 })
    }
    return NextResponse.json({ user: toSafeUser(user) }, { status: 200 })
  } catch {
    return NextResponse.json({ user: null }, { status: 200 })
  }
}
