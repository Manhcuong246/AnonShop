'use client'

import { useState } from 'react'
import { Star, StarHalf, X, Plus, Minus } from 'lucide-react'

const sidebarCategories = [
  {
    icon: '/assets/images/icons/dress.svg',
    alt: 'clothes',
    title: 'Clothes',
    items: [
      { name: 'Shirt', stock: 300 },
      { name: 'shorts & jeans', stock: 60 },
      { name: 'jacket', stock: 50 },
      { name: 'dress & frock', stock: 87 },
    ],
  },
  {
    icon: '/assets/images/icons/shoes.svg',
    alt: 'footwear',
    title: 'Footwear',
    items: [
      { name: 'Sports', stock: 45 },
      { name: 'Formal', stock: 75 },
      { name: 'Casual', stock: 35 },
      { name: 'Safety Shoes', stock: 26 },
    ],
  },
  {
    icon: '/assets/images/icons/jewelry.svg',
    alt: 'jewelry',
    title: 'Jewelry',
    items: [
      { name: 'Earrings', stock: 46 },
      { name: 'Couple Rings', stock: 73 },
      { name: 'Necklace', stock: 61 },
    ],
  },
  {
    icon: '/assets/images/icons/perfume.svg',
    alt: 'perfume',
    title: 'Perfume',
    items: [
      { name: 'Clothes Perfume', stock: '12 pcs' },
      { name: 'Deodorant', stock: '60 pcs' },
      { name: 'jacket', stock: '50 pcs' },
      { name: 'dress & frock', stock: '87 pcs' },
    ],
  },
  {
    icon: '/assets/images/icons/cosmetics.svg',
    alt: 'cosmetics',
    title: 'Cosmetics',
    items: [
      { name: 'Shampoo', stock: 68 },
      { name: 'Sunscreen', stock: 46 },
      { name: 'Body Wash', stock: 79 },
      { name: 'Makeup Kit', stock: 23 },
    ],
  },
  {
    icon: '/assets/images/icons/glasses.svg',
    alt: 'glasses',
    title: 'Glasses',
    items: [
      { name: 'Sunglasses', stock: 50 },
      { name: 'Lenses', stock: 48 },
    ],
  },
  {
    icon: '/assets/images/icons/bag.svg',
    alt: 'bags',
    title: 'Bags',
    items: [
      { name: 'Shopping Bag', stock: 62 },
      { name: 'Gym Backpack', stock: 35 },
      { name: 'Purse', stock: 80 },
      { name: 'Wallet', stock: 75 },
    ],
  },
]

const bestSellers = [
  {
    img: '/assets/images/products/1.jpg',
    alt: 'baby fabric shoes',
    title: 'baby fabric shoes',
    stars: 5,
    oldPrice: '$5.00',
    price: '$4.00',
  },
  {
    img: '/assets/images/products/2.jpg',
    alt: "men's hoodies t-shirt",
    title: "men's hoodies t-shirt",
    stars: 4.5,
    oldPrice: '$17.00',
    price: '$7.00',
  },
  {
    img: '/assets/images/products/3.jpg',
    alt: "girls t-shirt",
    title: "girls t-shirt",
    stars: 4.5,
    oldPrice: '$5.00',
    price: '$3.00',
  },
  {
    img: '/assets/images/products/4.jpg',
    alt: 'woolen hat for men',
    title: 'woolen hat for men',
    stars: 5,
    oldPrice: '$15.00',
    price: '$12.00',
  },
]

function StarRating({ rating }) {
  return (
    <div className="showcase-rating">
      <Star size={14} className={rating >= 1 ? 'fill-current' : ''} />
      <Star size={14} className={rating >= 2 ? 'fill-current' : ''} />
      <Star size={14} className={rating >= 3 ? 'fill-current' : ''} />
      {rating >= 4 ? <Star size={14} className="fill-current" /> : rating >= 3.5 ? <StarHalf size={14} className="fill-current" /> : <Star size={14} />}
      {rating >= 5 ? <Star size={14} className="fill-current" /> : rating >= 4.5 ? <StarHalf size={14} className="fill-current" /> : <Star size={14} />}
    </div>
  )
}

export default function Sidebar({ sidebarOpen, onCloseSidebar }) {
  const [activeAccordion, setActiveAccordion] = useState(null)

  const toggleAccordion = (index) => {
    setActiveAccordion((prev) => (prev === index ? null : index))
  }

  return (
    <div className={`sidebar has-scrollbar${sidebarOpen ? ' active' : ''}`}>
      <div className="sidebar-category">
        <div className="sidebar-top">
          <h2 className="sidebar-title">Category</h2>
          <button className="sidebar-close-btn" onClick={onCloseSidebar} aria-label="Close sidebar">
            <X size={22} />
          </button>
        </div>

        <ul className="sidebar-menu-category-list">
          {sidebarCategories.map((cat, index) => (
            <li className="sidebar-menu-category" key={index}>
              <button
                className={`sidebar-accordion-menu${activeAccordion === index ? ' active' : ''}`}
                onClick={() => toggleAccordion(index)}
              >
                <div className="menu-title-flex">
                  <img
                    src={cat.icon}
                    alt={cat.alt}
                    className="menu-title-img"
                    width="20"
                    height="20"
                  />
                  <p className="menu-title">{cat.title}</p>
                </div>
                <div>
                  <Plus size={18} className="add-icon" />
                  <Minus size={18} className="remove-icon" />
                </div>
              </button>

              <ul className={`sidebar-submenu-category-list${activeAccordion === index ? ' active' : ''}`}>
                {cat.items.map((item, itemIndex) => (
                  <li className="sidebar-submenu-category" key={itemIndex}>
                    <a href="#" className="sidebar-submenu-title">
                      <p className="product-name">{item.name}</p>
                      <data value={item.stock} className="stock" title="Available Stock">
                        {item.stock}
                      </data>
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>

      <div className="product-showcase">
        <h3 className="showcase-heading">best sellers</h3>

        <div className="showcase-wrapper">
          <div className="showcase-container">
            {bestSellers.map((product, index) => (
              <div className="showcase" key={index}>
                <a href="#" className="showcase-img-box">
                  <img
                    src={product.img}
                    alt={product.alt}
                    width="75"
                    height="75"
                    className="showcase-img"
                  />
                </a>
                <div className="showcase-content">
                  <a href="#">
                    <h4 className="showcase-title">{product.title}</h4>
                  </a>
                  <StarRating rating={product.stars} />
                  <div className="price-box">
                    <del>{product.oldPrice}</del>
                    <p className="price">{product.price}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
