'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { X, Facebook, Linkedin, Globe } from 'lucide-react'
import '../../styles/auth-pages.css'

export default function RegisterPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    const form = e.target
    const get = (name) => (form[name]?.value ?? '').trim()
    const password = form.password?.value ?? ''
    const confirmPassword = form.confirmPassword?.value ?? ''

    if (password.length < 8) {
      setError('Mật khẩu phải có ít nhất 8 ký tự.')
      return
    }
    if (password !== confirmPassword) {
      setError('Mật khẩu và xác nhận mật khẩu không khớp.')
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: get('email'),
          password,
          confirmPassword,
          fullName: get('fullName'),
          phone: get('phone'),
          address: {
            line1: get('addressLine1'),
            line2: get('addressLine2'),
            ward: get('ward'),
            district: get('district'),
            city: get('city'),
            postalCode: get('postalCode'),
          },
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Đăng ký thất bại.')
        setLoading(false)
        return
      }
      router.push('/login')
      router.refresh()
    } catch {
      setError('Lỗi kết nối. Vui lòng thử lại.')
    }
    setLoading(false)
  }

  return (
    <div className="auth-page auth-page--register">
      <div className="login-modal__container">
        <Link
          href="/"
          className="login-modal__close"
          aria-label="Back to home"
        >
          <X size={24} />
        </Link>

        <div className="login-modal__form-wrap sign-up-container">
          <form
            className="login-modal__form login-modal__form--register"
            onSubmit={handleSubmit}
            noValidate
          >
            <h1 className="login-modal__form-title">Create Account</h1>
            {error && (
              <div className="login-form__error" role="alert" style={{ marginBottom: '1rem' }}>
                {error}
              </div>
            )}
            <div className="login-modal__social">
              <a href="#" className="login-modal__social-btn" aria-label="Facebook" onClick={(e) => e.preventDefault()}>
                <Facebook size={22} />
              </a>
              <a href="#" className="login-modal__social-btn" aria-label="Google" onClick={(e) => e.preventDefault()}>
                <Globe size={22} />
              </a>
              <a href="#" className="login-modal__social-btn" aria-label="LinkedIn" onClick={(e) => e.preventDefault()}>
                <Linkedin size={22} />
              </a>
            </div>
            <span className="login-modal__form-hint">or use your email for registration</span>

            <input type="text" placeholder="Họ và tên" className="login-modal__input" name="fullName" autoComplete="name" disabled={loading} />
            <input type="email" placeholder="Email" className="login-modal__input" name="email" required autoComplete="email" disabled={loading} />
            <div className="login-modal__row">
              <input type="password" placeholder="Mật khẩu" className="login-modal__input" name="password" required minLength={8} autoComplete="new-password" disabled={loading} />
              <input type="password" placeholder="Xác nhận mật khẩu" className="login-modal__input" name="confirmPassword" required autoComplete="new-password" disabled={loading} />
            </div>
            <input type="tel" placeholder="Số điện thoại" className="login-modal__input" name="phone" autoComplete="tel" disabled={loading} />

            <input type="text" placeholder="Địa chỉ (số nhà, đường)" className="login-modal__input" name="addressLine1" autoComplete="address-line1" disabled={loading} />
            <input type="text" placeholder="Địa chỉ bổ sung (tòa nhà, phòng...)" className="login-modal__input" name="addressLine2" autoComplete="address-line2" disabled={loading} />
            <div className="login-modal__row">
              <input type="text" placeholder="Phường / Xã" className="login-modal__input" name="ward" disabled={loading} />
              <input type="text" placeholder="Quận / Huyện" className="login-modal__input" name="district" disabled={loading} />
            </div>
            <div className="login-modal__row">
              <input type="text" placeholder="Tỉnh / Thành phố" className="login-modal__input" name="city" autoComplete="address-level2" disabled={loading} />
              <input type="text" placeholder="Mã bưu điện" className="login-modal__input" name="postalCode" autoComplete="postal-code" disabled={loading} />
            </div>

            <button type="submit" className="login-modal__btn" disabled={loading}>
              {loading ? 'Đang đăng ký…' : 'Sign Up'}
            </button>
            <p className="login-modal__toggle">
              Already have an account?{' '}
              <Link href="/login" className="login-modal__toggle-link">Sign in</Link>
            </p>
          </form>
        </div>

        <div className="login-modal__overlay-wrap">
          <div className="login-modal__overlay">
            <div className="login-modal__overlay-panel overlay-left">
              <h2 className="login-modal__overlay-title">Welcome Back!</h2>
              <p className="login-modal__overlay-text">Sign in with your account to continue</p>
              <Link href="/login" className="login-modal__btn login-modal__btn--ghost">
                Sign In
              </Link>
            </div>
            <div className="login-modal__overlay-panel overlay-right">
              <h2 className="login-modal__overlay-title">Hello, Friend!</h2>
              <p className="login-modal__overlay-text">Enter your details and start shopping with us</p>
              <Link href="/register" className="login-modal__btn login-modal__btn--ghost">
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
