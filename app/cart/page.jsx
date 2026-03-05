'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ShoppingCart, Star, ShieldCheck, Trash2 } from 'lucide-react'
import { useCart } from '../../context/CartContext'

const SHIPPING_THRESHOLD = 55
const SHIPPING_COST = 5.99
const VND_PER_USD = 25000

export default function CartPage() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    total,
    count,
  } = useCart()

  const [showCheckoutBlock, setShowCheckoutBlock] = useState(false)
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [removingIds, setRemovingIds] = useState(new Set())
  const REMOVE_ANIMATION_MS = 300

  const handleRemoveItem = (id) => {
    setRemovingIds((prev) => new Set(prev).add(id))
    setTimeout(() => {
      removeFromCart(id)
      setRemovingIds((prev) => {
        const next = new Set(prev)
        next.delete(id)
        return next
      })
    }, REMOVE_ANIMATION_MS)
  }

  const shipping = total >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST
  const grandTotal = total + shipping
  const amountVND = Math.round(grandTotal * VND_PER_USD)
  const orderId = `ORD${Date.now()}`

  const handleProceedToCheckout = () => {
    setShowCheckoutBlock(true)
    setError('')
  }

  const handlePayment = async () => {
    if (count === 0) {
      setError('Your cart is empty.')
      return
    }
    if (!fullName.trim()) {
      setError('Please enter your full name.')
      return
    }
    if (!phone.trim()) {
      setError('Please enter your phone number.')
      return
    }
    if (!address.trim()) {
      setError('Please enter your address.')
      return
    }
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/vnpay/create-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: amountVND,
          orderId,
          orderInfo: `Order ${orderId} - ${count} items - ${fullName.trim()}`,
          orderType: 'other',
          bankCode: '',
          language: 'en',
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Failed to create payment link.')
        setLoading(false)
        return
      }
      if (data.code === '00' && data.data) {
        window.location.href = data.data
        return
      }
      setError(data.message || 'Unknown error.')
    } catch (e) {
      setError(e.message || 'Connection error.')
    }
    setLoading(false)
  }

  return (
    <section className="cart-page">
      <div className="container">
        <header className="cart-page__header">
          <h1 className="cart-page__title">Your Shopping Cart</h1>
          <p className="cart-page__meta">
            {count === 0
              ? 'Your cart is empty'
              : `${count} ${count === 1 ? 'item' : 'items'} in your cart`}
            {count > 0 && (
              <span className="cart-page__meta-total"> — Subtotal ${total.toFixed(2)}</span>
            )}
          </p>
        </header>

        <div className="cart-page__layout">
          {/* Product list */}
          <div className="cart-page__items">
            {cart.length === 0 ? (
              <div className="cart-page__empty">
                <div className="cart-page__empty-icon" style={{ color: 'var(--sonic-silver)' }}>
                  <ShoppingCart size={48} />
                </div>
                <h3 className="cart-page__empty-title">Your cart is empty</h3>
                <p className="cart-page__empty-text">Add items you like from the shop to see them here.</p>
                <Link href="/products" className="cart-page__btn cart-page__btn--primary">
                  Continue Shopping
                </Link>
              </div>
            ) : (
              <ul className="cart-page__list">
                {cart.map((item) => (
                  <li
                    key={item.id}
                    className={`cart-page__card${removingIds.has(item.id) ? ' cart-page__card--removing' : ''}`}
                  >
                    <Link href={`/product/${item.id}`} className="cart-page__card-img-wrap">
                      <img src={item.image} alt={item.name} className="cart-page__card-img" />
                      {item.badge && (
                        <span className={`cart-page__card-badge${item.badgeStyle ? ' cart-page__card-badge--' + item.badgeStyle.replace(/\s+/g, '-') : ''}`}>
                          {item.badge}
                        </span>
                      )}
                    </Link>
                    <div className="cart-page__card-details">
                      <span className="cart-page__card-category">{item.category}</span>
                      <h3 className="cart-page__card-name">
                        <Link href={`/product/${item.id}`}>{item.name}</Link>
                      </h3>
                      {item.rating != null && (
                        <div className="cart-page__card-rating">
                          {[1, 2, 3, 4, 5].map((i) => (
                            <Star key={i} size={16} className={i <= item.rating ? 'fill-current' : ''} />
                          ))}
                          {item.reviews != null && (
                            <span className="cart-page__card-reviews">({item.reviews})</span>
                          )}
                        </div>
                      )}
                      <div className="cart-page__card-pricing">
                        <span className="cart-page__card-unit">${item.price.toFixed(2)} each</span>
                        {item.oldPrice != null && item.oldPrice > item.price && (
                          <del className="cart-page__card-old">${item.oldPrice.toFixed(2)}</del>
                        )}
                      </div>
                      <div className="cart-page__card-actions">
                        <div className="cart-page__quantity">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          className="cart-page__remove"
                          onClick={() => handleRemoveItem(item.id)}
                          disabled={removingIds.has(item.id)}
                          aria-label="Remove from cart"
                        >
                          <Trash2 size={18} />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                    <div className="cart-page__card-total">
                      <span className="cart-page__card-total-label">Line total</span>
                      <span className="cart-page__card-total-value">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Sidebar: Customer info + Order summary */}
          <aside className="cart-page__sidebar">
            {showCheckoutBlock && (
              <div className="cart-page__panel cart-page__panel--customer">
                <h2 className="cart-page__panel-title">
                  <span className="cart-page__panel-icon" aria-hidden>👤</span>
                  Customer information
                </h2>
                <p className="cart-page__panel-desc">We need this to deliver your order.</p>
                <div className="cart-page__form">
                  <label className="cart-page__label">
                    <span className="cart-page__label-text">Full name <em>(required)</em></span>
                    <input
                      type="text"
                      className="cart-page__input"
                      placeholder="e.g. Nguyen Van A"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </label>
                  <label className="cart-page__label">
                    <span className="cart-page__label-text">Phone number <em>(required)</em></span>
                    <input
                      type="tel"
                      className="cart-page__input"
                      placeholder="e.g. 0901 234 567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </label>
                  <label className="cart-page__label">
                    <span className="cart-page__label-text">Delivery address <em>(required)</em></span>
                    <textarea
                      className="cart-page__input cart-page__input--textarea"
                      placeholder="Street, ward, district, city"
                      rows={3}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                    />
                  </label>
                </div>
              </div>
            )}

            <div className="cart-page__panel cart-page__panel--summary">
              <h2 className="cart-page__panel-title">Order Summary</h2>
              <dl className="cart-page__summary-dl">
                <div className="cart-page__summary-row">
                  <dt>Subtotal</dt>
                  <dd>${total.toFixed(2)}</dd>
                </div>
                <div className="cart-page__summary-row">
                  <dt>Shipping</dt>
                  <dd>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</dd>
                </div>
                {showCheckoutBlock && (
                  <div className="cart-page__summary-row">
                    <dt>Converted (VND)</dt>
                    <dd>{amountVND.toLocaleString('vi-VN')} ₫</dd>
                  </div>
                )}
              </dl>
              <div className="cart-page__summary-total-row">
                <dt>Total</dt>
                <dd>${grandTotal.toFixed(2)}</dd>
              </div>
              <p className="cart-page__summary-note">Prices include VAT where applicable.</p>

              {!showCheckoutBlock ? (
                <>
                  <button
                    type="button"
                    className="cart-page__btn cart-page__btn--checkout"
                    onClick={handleProceedToCheckout}
                    disabled={count === 0}
                  >
                    Proceed to Checkout (VNPay)
                  </button>
                  <p className="cart-page__secure">Secure payment · SSL encrypted</p>
                </>
              ) : (
                <>
                  {error && <p className="cart-page__error">{error}</p>}
                  <button
                    type="button"
                    className="cart-page__btn cart-page__btn--checkout"
                    onClick={handlePayment}
                    disabled={loading || count === 0}
                  >
                    {loading ? 'Redirecting...' : 'Pay with VNPay'}
                  </button>
                  <p className="cart-page__secure">VNPay gateway (Sandbox)</p>
                </>
              )}
            </div>

            <div className="cart-page__panel cart-page__panel--muted">
              <p className="cart-page__secure-note">
                <ShieldCheck size={20} />
                Your payment and personal data are protected.
              </p>
            </div>

            <Link href="/products" className="cart-page__btn cart-page__btn--secondary">
              Continue Shopping
            </Link>
          </aside>
        </div>

      </div>
    </section>
  )
}
