'use client'

import Link from 'next/link'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'

const gridProducts = products.slice(0, 12)

function StarIcons({ count }) {
  return (
    <div className="showcase-rating">
      {[1, 2, 3, 4, 5].map((i) => (
        <ion-icon key={i} name={i <= count ? 'star' : 'star-outline'}></ion-icon>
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
                  className="btn-action"
                  onClick={() => toggleWishlist(product)}
                >
                  <ion-icon name={isInWishlist(product.id) ? 'heart' : 'heart-outline'}></ion-icon>
                </button>
                <Link href={`/product/${product.id}`} className="btn-action">
                  <ion-icon name="eye-outline"></ion-icon>
                </Link>
                <button className="btn-action">
                  <ion-icon name="repeat-outline"></ion-icon>
                </button>
                <button
                  className="btn-action"
                  onClick={() => addToCart(product)}
                >
                  <ion-icon name="bag-add-outline"></ion-icon>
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
