'use client'

import Link from 'next/link'
import { Star, Heart, ShoppingCart } from 'lucide-react'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'

const gridProducts = products.slice(0, 12)

function StarIcons({ count }) {
  return (
    <div className="showcase-rating">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={16} className={i <= count ? 'fill-current' : ''} />
      ))}
    </div>
  )
}

export default function ProductGrid() {
  const { addToCart, toggleWishlist, isInWishlist } = useCart()

  return (
    <div className="product-main">
      <h2 className="title">New Products</h2>
      <div className="product-grid">
        {gridProducts.map((product) => (
          <div className="showcase" key={product.id}>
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
                src={product.hoverImage}
                alt={product.name}
                width="300"
                className="product-img hover"
              />

              {product.badge && (
                <p className={`showcase-badge${product.badgeStyle ? ' ' + product.badgeStyle : ''}`}>
                  {product.badge}
                </p>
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
              <StarIcons count={product.rating} />
              <div className="price-box">
                <p className="price">${product.price.toFixed(2)}</p>
                <del>${product.oldPrice.toFixed(2)}</del>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
