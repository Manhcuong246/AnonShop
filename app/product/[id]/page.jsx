'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { useParams, notFound } from 'next/navigation'
import { getProductById, getRelatedProducts, categories } from '../../../data/products'
import { useCart } from '../../../context/CartContext'
import { useBreadcrumb } from '../../../context/BreadcrumbContext'
import '../../../styles/product-detail.css'

const DEFAULT_SPECS = [
  ['Material', 'Premium, durable'],
  ['Warranty', '12 months manufacturer'],
  ['Origin', 'See on product'],
  ['Shipping', 'Nationwide'],
  ['Returns', '7 days'],
]

const DEFAULT_DESCRIPTION = (
  <>
    <p>
      High-quality product, suitable for everyday use. Elegant design, easy to style.
    </p>
    <ul>
      <li>Durable, breathable material.</li>
      <li>Easy to care for, machine washable.</li>
      <li>Multiple sizes and colors.</li>
    </ul>
  </>
)

const SAMPLE_REVIEWS = [
  { author: 'John D.', stars: 5, text: 'Exactly as described, fast shipping. Very satisfied.' },
  { author: 'Jane M.', stars: 4, text: 'Good quality, fair price. Will buy again.' },
]

const COLOR_OPTIONS = [
  { value: 'white', label: 'White', bg: '#f4f4f5' },
  { value: 'black', label: 'Black', bg: '#27272a' },
]

function StarDisplay({ rating }) {
  const full = Math.floor(rating)
  const half = rating % 1 >= 0.5
  return (
    <div className="stars" aria-label={`${rating} stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className={`star ${i <= full ? 'filled' : i === full + 1 && half ? 'half' : ''}`}
        />
      ))}
    </div>
  )
}

export default function ProductDetailPage() {
  const params = useParams()
  const product = getProductById(params.id)

  const [currentSlide, setCurrentSlide] = useState(0)
  const [activeTab, setActiveTab] = useState('specs')
  const [quantity, setQuantity] = useState(1)
  const [selectedColor, setSelectedColor] = useState(0)
  const [addCartFeedback, setAddCartFeedback] = useState(false)

  const { addToCart, setCartOpen, toggleWishlist, isInWishlist } = useCart()
  const { setBreadcrumb } = useBreadcrumb()

  if (!product) notFound()

  const categoryLabel = categories.find((c) => c.value === product.category)?.label || product.category

  useEffect(() => {
    setBreadcrumb([
      { label: 'Home', href: '/' },
      { label: categoryLabel, href: '/products' },
      { label: product.name },
    ])
  }, [product, categoryLabel, setBreadcrumb])
  let images = [product.image, product.hoverImage].filter(Boolean)
  if (images.length === 0) images = [product.image]
  const totalSlides = images.length

  const goToSlide = useCallback(
    (index) => {
      let i = index
      if (i < 0) i = totalSlides - 1
      if (i >= totalSlides) i = 0
      setCurrentSlide(i)
    },
    [totalSlides]
  )

  useEffect(() => {
    const t = setInterval(() => goToSlide(currentSlide + 1), 5000)
    return () => clearInterval(t)
  }, [currentSlide, goToSlide])

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) addToCart(product)
    setCartOpen(true)
    setAddCartFeedback(true)
    setTimeout(() => setAddCartFeedback(false), 1500)
  }

  const discountPercent =
    product.oldPrice > product.price
      ? Math.round((1 - product.price / product.oldPrice) * 100)
      : 0

  return (
    <div className="product-detail-page">
      <div className="product-detail-wrapper">
          {/* Product Section */}
          <main className="product-main">
            <section className="product-section">
              {/* Gallery */}
              <div className="product-gallery">
                <div className="slideshow">
                  <div className="slideshow-track">
                    {images.map((src, i) => (
                      <div
                        key={i}
                        className={`slide${currentSlide === i ? ' active' : ''}`}
                      >
                        <img
                          src={src}
                          alt={`${product.name} - image ${i + 1}`}
                          className="slide-img"
                        />
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="slideshow-btn prev"
                    aria-label="Previous image"
                    onClick={() => goToSlide(currentSlide - 1)}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M15 18l-6-6 6-6" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className="slideshow-btn next"
                    aria-label="Next image"
                    onClick={() => goToSlide(currentSlide + 1)}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </button>
                  <div className="slideshow-dots">
                    {images.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        className={`slideshow-dot${currentSlide === i ? ' active' : ''}`}
                        aria-label={`Image ${i + 1}`}
                        onClick={() => setCurrentSlide(i)}
                      />
                    ))}
                  </div>
                </div>
                <div className="thumbnails">
                  {images.map((src, i) => (
                    <button
                      key={i}
                      type="button"
                      className={`thumb${currentSlide === i ? ' active' : ''}`}
                      onClick={() => setCurrentSlide(i)}
                    >
                      <img src={src} alt="" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Product Info */}
              <div className="product-info">
                {product.badge && (
                  <span className="product-badge">{product.badge}</span>
                )}
                <h1 className="product-title">{product.name}</h1>
                <p className="product-subtitle">
                  {categoryLabel} · High quality, fast shipping
                </p>

                <div className="product-rating">
                  <StarDisplay rating={product.rating} />
                  <span className="rating-text">{product.rating}</span>
                  <a href="#reviews-tab" className="review-count" onClick={(e) => { e.preventDefault(); setActiveTab('reviews'); }}>
                    ({product.reviews} reviews)
                  </a>
                </div>

                <div className="product-price-block">
                  <span className="price-current">${product.price.toFixed(2)}</span>
                  {product.oldPrice > product.price && (
                    <>
                      <span className="price-old">${product.oldPrice.toFixed(2)}</span>
                      {discountPercent > 0 && (
                        <span className="price-badge">-{discountPercent}%</span>
                      )}
                    </>
                  )}
                </div>

                <p className="product-desc">
                  Quality product, modern design. Suitable for everyday use.
                  Manufacturer warranty, 7-day returns if defective.
                </p>

                <div className="product-options">
                  <div className="option-group">
                    <label className="option-label">Color</label>
                    <div className="color-options">
                      {COLOR_OPTIONS.map((c, i) => (
                        <button
                          key={c.value}
                          type="button"
                          className={`color-btn${selectedColor === i ? ' active' : ''}`}
                          title={c.label}
                          style={{ background: c.bg }}
                          onClick={() => setSelectedColor(i)}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="option-group">
                    <label className="option-label">Quantity</label>
                    <div className="quantity-selector">
                      <button
                        type="button"
                        className="qty-btn minus"
                        aria-label="Decrease"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      >
                        −
                      </button>
                      <input
                        type="number"
                        className="qty-input"
                        value={quantity}
                        min={1}
                        max={10}
                        readOnly
                      />
                      <button
                        type="button"
                        className="qty-btn plus"
                        aria-label="Increase"
                        onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div className="product-actions">
                  <button
                    type="button"
                    className="btn btn-primary btn-add-cart"
                    onClick={handleAddToCart}
                    style={addCartFeedback ? { background: 'var(--pd-success)' } : {}}
                  >
                    <svg className="btn-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="9" cy="21" r="1" />
                      <circle cx="20" cy="21" r="1" />
                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                    </svg>
                    {addCartFeedback ? 'Added!' : 'Add to cart'}
                  </button>
                  <button
                    type="button"
                    className={`btn btn-secondary btn-wishlist${isInWishlist(product.id) ? ' active' : ''}`}
                    aria-label="Wishlist"
                    onClick={() => toggleWishlist(product)}
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill={isInWishlist(product.id) ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </button>
                </div>

                <div className="product-meta">
                  <div className="meta-item">
                    <span className="meta-icon">✓</span>
                    12-month manufacturer warranty
                  </div>
                  <div className="meta-item">
                    <span className="meta-icon">✓</span>
                    Nationwide shipping, 7-day return support
                  </div>
                </div>
              </div>
            </section>

            {/* Tabs */}
            <section className="product-tabs">
              <div className="tabs-header">
                <button
                  type="button"
                  className={`tab-btn${activeTab === 'specs' ? ' active' : ''}`}
                  onClick={() => setActiveTab('specs')}
                >
                  Specifications
                </button>
                <button
                  type="button"
                  className={`tab-btn${activeTab === 'description' ? ' active' : ''}`}
                  onClick={() => setActiveTab('description')}
                >
                  Description
                </button>
                <button
                  type="button"
                  id="reviews-tab"
                  className={`tab-btn${activeTab === 'reviews' ? ' active' : ''}`}
                  onClick={() => setActiveTab('reviews')}
                >
                  Reviews
                </button>
              </div>
              <div className="tabs-content">
                <div className={`tab-pane${activeTab === 'specs' ? ' active' : ''}`}>
                  <table className="spec-table">
                    <tbody>
                      {DEFAULT_SPECS.map(([label, value], i) => (
                        <tr key={i}>
                          <td>{label}</td>
                          <td>{value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className={`tab-pane${activeTab === 'description' ? ' active' : ''}`}>
                  {DEFAULT_DESCRIPTION}
                </div>
                <div className={`tab-pane${activeTab === 'reviews' ? ' active' : ''}`}>
                  <div className="reviews-summary">
                    <div className="reviews-score">
                      <span className="score-number">{product.rating}</span>
                      <StarDisplay rating={product.rating} />
                      <span className="score-label">{product.reviews} reviews</span>
                    </div>
                  </div>
                  <div className="review-list">
                    {SAMPLE_REVIEWS.map((r, i) => (
                      <article key={i} className="review-item">
                        <div className="review-header">
                          <span className="review-author">{r.author}</span>
                          <div className="review-stars">{'★'.repeat(r.stars)}{'☆'.repeat(5 - r.stars)}</div>
                        </div>
                        <p className="review-text">{r.text}</p>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Related */}
            {getRelatedProducts(product.category, product.id, 4).length > 0 && (
              <section style={{ marginTop: '48px', paddingTop: '32px', borderTop: '1px solid var(--pd-border)' }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '20px' }}>Related products</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
                  {getRelatedProducts(product.category, product.id, 4).map((p) => (
                    <Link key={p.id} href={`/product/${p.id}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                      <div style={{ background: 'var(--pd-bg-card)', borderRadius: 'var(--pd-radius-sm)', overflow: 'hidden', border: '1px solid var(--pd-border)' }}>
                        <img src={p.image} alt={p.name} style={{ width: '100%', aspectRatio: '1', objectFit: 'cover' }} />
                        <div style={{ padding: '12px' }}>
                          <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>{p.name}</p>
                          <p style={{ fontSize: '0.95rem', color: 'var(--pd-price)', fontWeight: 700 }}>${p.price.toFixed(2)}</p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </main>
      </div>
    </div>
  )
}
