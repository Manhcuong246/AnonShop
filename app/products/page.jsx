'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { products as allProducts, categories } from '../../data/products'
import { useCart } from '../../context/CartContext'

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [onlySale, setOnlySale] = useState(false)
  const [onlyNew, setOnlyNew] = useState(false)
  const [maxPrice, setMaxPrice] = useState(200)
  const [sort, setSort] = useState('popular')

  const { addToCart, toggleWishlist, isInWishlist } = useCart()

  const filteredProducts = useMemo(() => {
    let list = allProducts.filter((p) => p.price <= maxPrice)

    if (selectedCategory !== 'all') {
      list = list.filter((p) => p.category === selectedCategory)
    }
    if (onlySale) {
      list = list.filter((p) => p.isSale)
    }
    if (onlyNew) {
      list = list.filter((p) => p.isNew)
    }

    switch (sort) {
      case 'price-asc':
        list = [...list].sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        list = [...list].sort((a, b) => b.price - a.price)
        break
      case 'rating':
        list = [...list].sort((a, b) => b.rating - a.rating)
        break
      default:
        break
    }

    return list
  }, [selectedCategory, onlySale, onlyNew, maxPrice, sort])

  return (
    <section className="product-container">
          <div className="container">
            {/* Filter sidebar on left (new, separate from original home sidebar) */}
            <aside
              className="sidebar has-scrollbar"
              style={{ maxWidth: '260px' }}
            >
              <div className="sidebar-category">
                <div className="sidebar-top">
                  <h2 className="sidebar-title">Bộ lọc</h2>
                </div>

                {/* Category filter */}
                <div className="mb-5">
                  <h3 className="sidebar-title" style={{ marginBottom: '12px' }}>
                    Danh mục
                  </h3>
                  <ul className="sidebar-menu-category-list">
                    {categories.map((cat) => (
                      <li
                        key={cat.value}
                        className="sidebar-menu-category"
                      >
                        <button
                          className={`sidebar-accordion-menu flex items-center justify-between ${
                            selectedCategory === cat.value ? 'active' : ''
                          }`}
                          onClick={() => setSelectedCategory(cat.value)}
                        >
                          <p className="menu-title">{cat.label}</p>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Price filter */}
                <div className="mb-5">
                  <h3 className="sidebar-title" style={{ marginBottom: '12px' }}>
                    Giá tối đa
                  </h3>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs" style={{ color: '#6b7280' }}>$0</span>
                    <span className="text-xs font-semibold" style={{ color: '#111827' }}>
                      ${maxPrice}
                    </span>
                    <span className="text-xs" style={{ color: '#6b7280' }}>$200</span>
                  </div>
                  <input
                    type="range"
                    min={20}
                    max={200}
                    step={5}
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full"
                  />
                </div>

                {/* Flags */}
                <div className="mb-5">
                  <h3 className="sidebar-title" style={{ marginBottom: '12px' }}>
                    Trạng thái
                  </h3>
                  <div className="flex flex-col gap-2 text-sm">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={onlySale}
                        onChange={(e) => setOnlySale(e.target.checked)}
                      />
                      <span>Đang giảm giá</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={onlyNew}
                        onChange={(e) => setOnlyNew(e.target.checked)}
                      />
                      <span>Sản phẩm mới</span>
                    </label>
                  </div>
                </div>

                {/* Sort */}
                <div className="mb-5">
                  <h3 className="sidebar-title" style={{ marginBottom: '12px' }}>
                    Sắp xếp
                  </h3>
                  <select
                    className="w-full py-2 px-3 border rounded-md text-sm"
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                  >
                    <option value="popular">Phổ biến nhất</option>
                    <option value="price-asc">Giá tăng dần</option>
                    <option value="price-desc">Giá giảm dần</option>
                    <option value="rating">Đánh giá cao</option>
                  </select>
                </div>
              </div>
            </aside>

            {/* Products grid on right (reuse showcase styles to keep design) */}
            <section className="product-box" style={{ flex: 1 }}>
              <div className="product-main">
                <h2 className="title">Tất cả sản phẩm</h2>
                <p
                  className="text-sm mb-4"
                  style={{ color: '#6b7280', fontFamily: 'Poppins' }}
                >
                  Đang hiển thị {filteredProducts.length} sản phẩm
                </p>

                <div className="product-grid">
                  {filteredProducts.map((product) => (
                    <article className="showcase" key={product.id}>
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
                          <p
                            className={`showcase-badge${
                              product.badgeStyle ? ' ' + product.badgeStyle : ''
                            }`}
                          >
                            {product.badge}
                          </p>
                        )}

                        <div className="showcase-actions">
                          <button
                            className="btn-action"
                            onClick={() => toggleWishlist(product)}
                          >
                            <ion-icon
                              name={
                                isInWishlist(product.id)
                                  ? 'heart'
                                  : 'heart-outline'
                              }
                            ></ion-icon>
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

                        <div className="showcase-rating">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <ion-icon
                              key={star}
                              name={
                                star <= product.rating ? 'star' : 'star-outline'
                              }
                            ></ion-icon>
                          ))}
                        </div>

                        <div className="price-box">
                          <p className="price">${product.price.toFixed(2)}</p>
                          <del>${product.oldPrice.toFixed(2)}</del>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          </div>
    </section>
  )
}

