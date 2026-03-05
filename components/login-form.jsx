'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export function LoginForm({ className = '', ...props }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    const form = e.target
    const email = form.email?.value?.trim() ?? ''
    const password = form.password?.value ?? ''
    if (!email || !password) {
      setError('Please enter email and password.')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Login failed.')
        setLoading(false)
        return
      }
      router.push('/')
      router.refresh()
    } catch {
      setError('Connection error. Please try again.')
    }
    setLoading(false)
  }

  return (
    <form
      className={`login-form ${className}`.trim()}
      {...props}
      onSubmit={handleSubmit}
    >
      <div className="login-form__header">
        <h1 className="login-form__title">Login to your account</h1>
        <p className="login-form__desc">Enter your email below to login to your account</p>
      </div>
      {error && (
        <div className="login-form__error" role="alert">
          {error}
        </div>
      )}
      <div className="login-form__field">
        <label htmlFor="email" className="login-form__label">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="m@example.com"
          required
          autoComplete="email"
          className="login-form__input"
          disabled={loading}
        />
      </div>
      <div className="login-form__field">
        <div className="login-form__row">
          <label htmlFor="password" className="login-form__label">Password</label>
          <a href="#" className="login-form__forgot" onClick={(e) => e.preventDefault()}>Forgot your password?</a>
        </div>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className="login-form__input"
          disabled={loading}
        />
      </div>
      <button type="submit" className="login-form__submit" disabled={loading}>
        {loading ? 'Signing in…' : 'Login'}
      </button>
      <div className="login-form__divider">Or continue with</div>
      <div className="login-form__field">
        <button type="button" className="login-form__outline" disabled>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
          </svg>
          Login with GitHub (coming soon)
        </button>
        <p className="login-form__footer">
          Don&apos;t have an account? <Link href="/register" className="login-form__footer-link">Sign up</Link>
        </p>
      </div>
    </form>
  )
}
