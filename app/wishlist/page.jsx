'use client'

import Link from 'next/link'
import { Heart, Eye, ShoppingCart, Star } from 'lucide-react'
import { useCart } from '../../context/CartContext'

export default function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart } = useCart()
  const count = wishlist.length

  return (
    <section className="wishlist-page">
      {/* Hero */}
      <div className="wishlist-page__hero">
        <div className="container">
          <div className="wishlist-page__hero-inner">
            <span className="wishlist-page__hero-icon" aria-hidden>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </span>
            <h1 className="wishlist-page__title">Wishlist</h1>
            <p className="wishlist-page__subtitle">
              {count === 0
                ? 'Items you save will appear here'
                : `${count} ${count === 1 ? 'item' : 'items'} you love`}
            </p>
          </div>
        </div>
      </div>

      <div className="container wishlist-page__container">
        {count === 0 ? (
          <div className="wishlist-page__empty">
            <div className="wishlist-page__empty-icon">
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </div>
            <h2 className="wishlist-page__empty-title">Your wishlist is empty</h2>
            <p className="wishlist-page__empty-text">Save items you love by tapping the heart. We’ll keep them here for you.</p>
            <Link href="/products" className="wishlist-page__btn wishlist-page__btn--primary">
              Discover products
            </Link>
          </div>
        ) : (
          <>
            <div className="wishlist-page__grid">
              {wishlist.map((product) => (
                <article className="wishlist-page__card" key={product.id}>
                  <div className="wishlist-page__card-banner">
                    <Link href={`/product/${product.id}`} className="wishlist-page__card-link">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="wishlist-page__card-img"
                      />
                      <img
                        src={product.hoverImage}
                        alt=""
                        className="wishlist-page__card-img wishlist-page__card-img--hover"
                      />
                    </Link>
                    {product.badge && (
                      <span className={`wishlist-page__badge${product.badgeStyle ? ' wishlist-page__badge--' + product.badgeStyle : ''}`}>
                        {product.badge}
                      </span>
                    )}
                    <div className="wishlist-page__card-actions">
                      <button
                        type="button"
                        className="wishlist-page__action wishlist-page__action--heart"
                        onClick={() => toggleWishlist(product)}
                        title="Remove from wishlist"
                        aria-label="Remove from wishlist"
                      >
                        <Heart size={20} className="fill-current" />
                      </button>
                      <Link href={`/product/${product.id}`} className="wishlist-page__action" title="View product" aria-label="View product">
                        <Eye size={20} />
                      </Link>
                      <button
                        type="button"
                        className="wishlist-page__action"
                        onClick={() => addToCart(product)}
                        title="Add to cart"
                        aria-label="Add to cart"
                      >
                        <ShoppingCart size={20} />
                      </button>
                    </div>
                  </div>
                  <div className="wishlist-page__card-content">
                    <Link href={`/product/${product.id}`} className="wishlist-page__card-category">
                      {product.category}
                    </Link>
                    <h3 className="wishlist-page__card-title">
                      <Link href={`/product/${product.id}`}>{product.name}</Link>
                    </h3>
                    <div className="wishlist-page__card-rating">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star key={i} size={16} className={i <= product.rating ? 'fill-current' : ''} />
                      ))}
                    </div>
                    <div className="wishlist-page__card-price">
                      <span className="wishlist-page__card-price-current">${product.price.toFixed(2)}</span>
                      {product.oldPrice != null && (
                        <del>${product.oldPrice.toFixed(2)}</del>
                      )}
                    </div>
                    <button
                      type="button"
                      className="wishlist-page__add-cart"
                      onClick={() => addToCart(product)}
                    >
                      Add to cart
                    </button>
                  </div>
                </article>
              ))}
            </div>
            <p className="wishlist-page__footer-text">
              <Link href="/products">Continue shopping</Link>
            </p>
          </>
        )}
      </div>
    </section>
  )
}
