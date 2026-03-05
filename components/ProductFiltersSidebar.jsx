'use client'

import { useState, useMemo } from 'react'
import { Plus, Minus } from 'lucide-react'

/**
 * Cấu trúc category giống Sidebar: có icon, title, sub-items (name + value để filter).
 * value trùng với product.category trong data/products.
 */
const FILTER_CATEGORIES = [
  {
    icon: '/assets/images/icons/dress.svg',
    alt: 'clothes',
    title: 'Clothes',
    items: [
      { name: 'Shirt', value: 'shirt' },
      { name: 'Shorts & jeans', value: 'shorts' },
      { name: 'Jacket', value: 'jacket' },
      { name: 'Dress & frock', value: 'clothes' },
    ],
  },
  {
    icon: '/assets/images/icons/shoes.svg',
    alt: 'footwear',
    title: 'Footwear',
    items: [
      { name: 'Sports', value: 'sports' },
      { name: 'Shoes', value: 'shoes' },
    ],
  },
  {
    icon: '/assets/images/icons/jewelry.svg',
    alt: 'jewelry',
    title: 'Jewelry',
    items: [
      { name: 'Jewellery', value: 'jewellery' },
    ],
  },
  {
    icon: '/assets/images/icons/perfume.svg',
    alt: 'perfume',
    title: 'Perfume',
    items: [
      { name: 'Perfume', value: 'perfume' },
    ],
  },
  {
    icon: '/assets/images/icons/cosmetics.svg',
    alt: 'cosmetics',
    title: 'Cosmetics',
    items: [
      { name: 'Cosmetics', value: 'cosmetics' },
    ],
  },
  {
    icon: '/assets/images/icons/watch.svg',
    alt: 'watches',
    title: 'Watches',
    items: [
      { name: 'Watches', value: 'watches' },
    ],
  },
]

export default function ProductFiltersSidebar({
  products = [],
  selectedCategory,
  onCategoryChange,
  maxPrice,
  onMaxPriceChange,
  onlySale,
  onOnlySaleChange,
  onlyNew,
  onOnlyNewChange,
  sort,
  onSortChange,
}) {
  const [categoryBlockOpen, setCategoryBlockOpen] = useState(true)
  const [openCategoryIndex, setOpenCategoryIndex] = useState(0) // main category expanded (0 = Clothes, 1 = Footwear, ...)
  const [priceOpen, setPriceOpen] = useState(true)
  const [statusOpen, setStatusOpen] = useState(true)
  const [sortOpen, setSortOpen] = useState(true)

  const toggleCategoryExpand = (index) => {
    setOpenCategoryIndex((prev) => (prev === index ? null : index))
  }

  // Đếm số sản phẩm theo từng value (category)
  const countByCategory = useMemo(() => {
    const map = { all: products.length }
    products.forEach((p) => {
      map[p.category] = (map[p.category] || 0) + 1
    })
    return map
  }, [products])

  const priceMin = 0
  const priceMax = 200

  return (
    <div className="products-filters-sidebar">
      <h2 className="products-filters-sidebar__heading">Filters</h2>

      {/* CATEGORY - accordion 2 cấp giống Sidebar */}
      <div className="products-filters-sidebar__block">
        <button
          type="button"
          className={`products-filters-sidebar__accordion${categoryBlockOpen ? ' active' : ''}`}
          onClick={() => setCategoryBlockOpen((o) => !o)}
          aria-expanded={categoryBlockOpen}
        >
          <span className="products-filters-sidebar__label">Category</span>
          <div className="products-filters-sidebar__accordion-icons">
            <Plus size={18} className="add-icon" />
            <Minus size={18} className="remove-icon" />
          </div>
        </button>
        <div className={`products-filters-sidebar__content${categoryBlockOpen ? ' active' : ''}`}>
          <ul className="products-filters-sidebar__menu-list">
            <li className="products-filters-sidebar__menu-item">
              <button
                type="button"
                className={`products-filters-sidebar__cat-btn${selectedCategory === 'all' ? ' is-active' : ''}`}
                onClick={() => onCategoryChange('all')}
              >
                <span>All</span>
                <data className="products-filters-sidebar__count">{countByCategory.all ?? 0}</data>
              </button>
            </li>
            {FILTER_CATEGORIES.map((cat, catIndex) => (
              <li key={catIndex} className="products-filters-sidebar__menu-category">
                <button
                  type="button"
                  className={`products-filters-sidebar__accordion sub${openCategoryIndex === catIndex ? ' active' : ''}`}
                  onClick={() => toggleCategoryExpand(catIndex)}
                  aria-expanded={openCategoryIndex === catIndex}
                >
                  <div className="products-filters-sidebar__accordion-title">
                    <img src={cat.icon} alt={cat.alt} className="products-filters-sidebar__icon" width="20" height="20" />
                    <span className="products-filters-sidebar__menu-title">{cat.title}</span>
                  </div>
                  <div className="products-filters-sidebar__accordion-icons">
                    <Plus size={18} className="add-icon" />
                    <Minus size={18} className="remove-icon" />
                  </div>
                </button>
                <ul className={`products-filters-sidebar__submenu${openCategoryIndex === catIndex ? ' active' : ''}`}>
                  {cat.items.map((item) => {
                    const count = countByCategory[item.value] ?? 0
                    return (
                      <li key={`${catIndex}-${item.value}`} className="products-filters-sidebar__submenu-item">
                        <button
                          type="button"
                          className={`products-filters-sidebar__cat-btn${selectedCategory === item.value ? ' is-active' : ''}`}
                          onClick={() => onCategoryChange(item.value)}
                        >
                          <span>{item.name}</span>
                          <data className="products-filters-sidebar__count">{count}</data>
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Giá (Price) */}
      <div className="products-filters-sidebar__block">
        <button
          type="button"
          className={`products-filters-sidebar__accordion${priceOpen ? ' active' : ''}`}
          onClick={() => setPriceOpen((o) => !o)}
          aria-expanded={priceOpen}
        >
          <span className="products-filters-sidebar__label">Price</span>
          <div className="products-filters-sidebar__accordion-icons">
            <Plus size={18} className="add-icon" />
            <Minus size={18} className="remove-icon" />
          </div>
        </button>
        <div className={`products-filters-sidebar__content${priceOpen ? ' active' : ''}`}>
          <div className="products-filters-sidebar__price-row">
            <span>${priceMin}</span>
            <strong>${maxPrice}</strong>
            <span>${priceMax}</span>
          </div>
          <input
            type="range"
            min={priceMin}
            max={priceMax}
            step={5}
            value={maxPrice}
            onChange={(e) => onMaxPriceChange(Number(e.target.value))}
            className="products-filters-sidebar__range"
          />
        </div>
      </div>

      {/* Status (Sale / New) */}
      <div className="products-filters-sidebar__block">
        <button
          type="button"
          className={`products-filters-sidebar__accordion${statusOpen ? ' active' : ''}`}
          onClick={() => setStatusOpen((o) => !o)}
          aria-expanded={statusOpen}
        >
          <span className="products-filters-sidebar__label">Status</span>
          <div className="products-filters-sidebar__accordion-icons">
            <Plus size={18} className="add-icon" />
            <Minus size={18} className="remove-icon" />
          </div>
        </button>
        <div className={`products-filters-sidebar__content${statusOpen ? ' active' : ''}`}>
          <label className="products-filters-sidebar__check">
            <input
              type="checkbox"
              checked={onlySale}
              onChange={(e) => onOnlySaleChange(e.target.checked)}
            />
            <span>On sale</span>
          </label>
          <label className="products-filters-sidebar__check">
            <input
              type="checkbox"
              checked={onlyNew}
              onChange={(e) => onOnlyNewChange(e.target.checked)}
            />
            <span>New arrivals</span>
          </label>
        </div>
      </div>

      {/* Sort by */}
      <div className="products-filters-sidebar__block">
        <button
          type="button"
          className={`products-filters-sidebar__accordion${sortOpen ? ' active' : ''}`}
          onClick={() => setSortOpen((o) => !o)}
          aria-expanded={sortOpen}
        >
          <span className="products-filters-sidebar__label">Sort by</span>
          <div className="products-filters-sidebar__accordion-icons">
            <Plus size={18} className="add-icon" />
            <Minus size={18} className="remove-icon" />
          </div>
        </button>
        <div className={`products-filters-sidebar__content${sortOpen ? ' active' : ''}`}>
          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value)}
            className="products-filters-sidebar__select"
          >
            <option value="popular">Most popular</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="rating">Top rated</option>
          </select>
        </div>
      </div>
    </div>
  )
}
