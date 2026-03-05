'use client'

import { useMemo, useState } from 'react'
import { products as allProducts } from '../../data/products'
import ProductCard from '../../components/ProductCard'
import ProductFiltersSidebar from '../../components/ProductFiltersSidebar'

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [onlySale, setOnlySale] = useState(false)
  const [onlyNew, setOnlyNew] = useState(false)
  const [maxPrice, setMaxPrice] = useState(200)
  const [sort, setSort] = useState('popular')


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
            {/* Bộ lọc - dùng logic Category/Sidebar (accordion + icon) + giá, status, sort */}
            <aside className="sidebar has-scrollbar" style={{ maxWidth: '280px' }}>
              <ProductFiltersSidebar
                products={allProducts}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                maxPrice={maxPrice}
                onMaxPriceChange={setMaxPrice}
                onlySale={onlySale}
                onOnlySaleChange={setOnlySale}
                onlyNew={onlyNew}
                onOnlyNewChange={setOnlyNew}
                sort={sort}
                onSortChange={setSort}
              />
            </aside>

            {/* Products grid on right (reuse showcase styles to keep design) */}
            <section className="product-box" style={{ flex: 1 }}>
              <div className="product-main">
                <h2 className="title">All products</h2>
                <p className="text-sm" style={{ color: 'var(--sonic-silver)', marginBottom: '16px' }}>
                  Showing {filteredProducts.length} products
                </p>

                <div className="product-grid">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            </section>
          </div>
    </section>
  )
}

