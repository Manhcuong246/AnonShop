'use client'

import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { X, Facebook, Linkedin, Globe } from 'lucide-react'

export default function LoginSignupModal({ isOpen, onClose }) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const [rightPanelActive, setRightPanelActive] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    const handleEscape = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [isOpen, onClose])

  if (!isOpen || !mounted) return null

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose()
  }

  const modalContent = (
    <div
      className="login-modal__backdrop"
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-label="Login or sign up"
    >
      <div
        className={`login-modal__container${rightPanelActive ? ' right-panel-active' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="login-modal__close"
          onClick={onClose}
          aria-label="Close"
        >
          <X size={24} />
        </button>

        <div className="login-modal__form-wrap sign-in-container">
          <form className="login-modal__form" onSubmit={(e) => e.preventDefault()}>
            <h1 className="login-modal__form-title">Sign in</h1>
            <div className="login-modal__social">
              <a href="#" className="login-modal__social-btn" aria-label="Facebook"><Facebook size={22} /></a>
              <a href="#" className="login-modal__social-btn" aria-label="Google"><Globe size={22} /></a>
              <a href="#" className="login-modal__social-btn" aria-label="LinkedIn"><Linkedin size={22} /></a>
            </div>
            <span className="login-modal__form-hint">or use your account</span>
            <input type="email" placeholder="Email" className="login-modal__input" />
            <input type="password" placeholder="Password" className="login-modal__input" />
            <a href="#" className="login-modal__link">Forgot your password?</a>
            <button type="submit" className="login-modal__btn">Sign In</button>
            <p className="login-modal__toggle">
              Don&apos;t have an account?{' '}
              <button type="button" onClick={() => setRightPanelActive(true)}>Create account</button>
            </p>
          </form>
        </div>

        <div className="login-modal__form-wrap sign-up-container">
          <form className="login-modal__form" onSubmit={(e) => e.preventDefault()}>
            <h1 className="login-modal__form-title">Create Account</h1>
            <div className="login-modal__social">
              <a href="#" className="login-modal__social-btn" aria-label="Facebook"><Facebook size={22} /></a>
              <a href="#" className="login-modal__social-btn" aria-label="Google"><Globe size={22} /></a>
              <a href="#" className="login-modal__social-btn" aria-label="LinkedIn"><Linkedin size={22} /></a>
            </div>
            <span className="login-modal__form-hint">or use your email for registration</span>
            <input type="text" placeholder="Name" className="login-modal__input" />
            <input type="email" placeholder="Email" className="login-modal__input" />
            <input type="password" placeholder="Password" className="login-modal__input" />
            <button type="submit" className="login-modal__btn">Sign Up</button>
            <p className="login-modal__toggle">
              Already have an account?{' '}
              <button type="button" onClick={() => setRightPanelActive(false)}>Sign in</button>
            </p>
          </form>
        </div>

        <div className="login-modal__overlay-wrap">
          <div className="login-modal__overlay">
            <div className="login-modal__overlay-panel overlay-left">
              <h2 className="login-modal__overlay-title">Welcome Back!</h2>
              <p className="login-modal__overlay-text">Sign in with your account to continue</p>
              <button
                type="button"
                className="login-modal__btn login-modal__btn--ghost"
                onClick={() => setRightPanelActive(false)}
              >
                Sign In
              </button>
            </div>
            <div className="login-modal__overlay-panel overlay-right">
              <h2 className="login-modal__overlay-title">Hello, Friend!</h2>
              <p className="login-modal__overlay-text">Enter your details and start shopping with us</p>
              <button
                type="button"
                className="login-modal__btn login-modal__btn--ghost"
                onClick={() => setRightPanelActive(true)}
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  return createPortal(modalContent, document.body)
}
