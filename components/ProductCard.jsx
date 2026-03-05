'use client'

import Link from 'next/link'
import { Star, Heart, ShoppingCart } from 'lucide-react'
import { useCart } from '../context/CartContext'

/**
 * Reusable product card: ảnh, nhãn (badge), hover đổi ảnh + hiện nút action, category, tên, rating, giá.
 * @param {{ product: object, variant?: 'default'|'compact' }} props
 * - variant 'default': dùng trong .product-grid (trang /products), có hover scale + actions trượt vào.
 * - variant 'compact': dùng trong You may also like / wishlist, card gọn.
 */
export default function ProductCard({ product, variant = 'default' }) {
  const { addToCart, toggleWishlist, isInWishlist } = useCart()
  const isCompact = variant === 'compact'

  const badgeClass = product.badgeStyle
    ? ' ' + String(product.badgeStyle).trim().split(/\s+/).join(' ')
    : ''

  if (isCompact) {
    return (
      <Link
        href={`/product/${product.id}`}
        className="product-card product-card--compact"
      >
        <div className="product-card__banner">
          <img
            src={product.image}
            alt={product.name}
            className="product-card__img"
          />
          {product.badge && (
            <span className={`product-card__badge${badgeClass}`}>
              {product.badge}
            </span>
          )}
        </div>
        <div className="product-card__body">
          <span className="product-card__category">{product.category}</span>
          <h3 className="product-card__title">{product.name}</h3>
          <div className="product-card__price">
            <span className="product-card__price-current">
              ${product.price.toFixed(2)}
            </span>
            {product.oldPrice != null && product.oldPrice > product.price && (
              <del className="product-card__price-old">
                ${product.oldPrice.toFixed(2)}
              </del>
            )}
          </div>
        </div>
      </Link>
    )
  }

  // Default: dùng class showcase để .product-grid CSS áp dụng (hover, nhãn, actions)
  return (
    <article className="showcase">
      <div className="showcase-banner">
        <Link href={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            width="300"
            className="product-img default"
          />
        </Link>
        <img
          src={product.hoverImage || product.image}
          alt=""
          width="300"
          className="product-img hover"
        />
        {product.badge && (
          <p className={`showcase-badge${badgeClass}`}>{product.badge}</p>
        )}
        <div className="showcase-actions">
          <button
            type="button"
            className="btn-action"
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleWishlist(product); }}
            aria-label={isInWishlist(product.id) ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart size={18} className={isInWishlist(product.id) ? 'fill-current' : ''} />
          </button>
          <button
            type="button"
            className="btn-action"
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); addToCart(product); }}
            aria-label="Add to cart"
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
      <div className="showcase-content">
        <Link href={`/product/${product.id}`} className="showcase-category">
          {product.category}
        </Link>
        <h3>
          <Link href={`/product/${product.id}`} className="showcase-title">
            {product.name}
          </Link>
        </h3>
        <div className="showcase-rating">
          {[1, 2, 3, 4, 5].map((i) => (
            <Star
              key={i}
              size={16}
              className={i <= product.rating ? 'fill-current' : ''}
            />
          ))}
        </div>
        <div className="price-box">
          <p className="price">${product.price.toFixed(2)}</p>
          {product.oldPrice != null && (
            <del>${product.oldPrice.toFixed(2)}</del>
          )}
        </div>
      </div>
    </article>
  )
}
