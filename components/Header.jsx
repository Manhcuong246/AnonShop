'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  Menu,
  Home,
  X,
  Plus,
  Minus,
  ChevronRight,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from 'lucide-react'
import { useCart } from '../context/CartContext'
import CartDropdown from './CartDropdown'

const CART_DROPDOWN_HIDE_DELAY = 150
const REMOVE_ANIMATION_MS = 320

export default function Header({
  mobileNavOpen,
  onOpenMobileNav,
  onCloseMobileNav,
}) {
  const [activeAccordion, setActiveAccordion] = useState(null)
  const [cartDropdownOpen, setCartDropdownOpen] = useState(false)
  const [exitingCartIds, setExitingCartIds] = useState(new Set())
  const cartHideTimeoutRef = useRef(null)
  const { count, wishlist, cart, total, removeFromCart, updateQuantity } = useCart()
  const wishlistCount = wishlist.length

  const clearCartHideTimeout = () => {
    if (cartHideTimeoutRef.current) {
      clearTimeout(cartHideTimeoutRef.current)
      cartHideTimeoutRef.current = null
    }
  }

  const handleCartAreaEnter = () => {
    clearCartHideTimeout()
    setCartDropdownOpen(true)
  }

  const handleCartAreaLeave = () => {
    cartHideTimeoutRef.current = setTimeout(() => setCartDropdownOpen(false), CART_DROPDOWN_HIDE_DELAY)
  }

  const handleRemoveFromCartDropdown = (id) => {
    setExitingCartIds((prev) => new Set(prev).add(id))
    setTimeout(() => {
      removeFromCart(id)
      setExitingCartIds((prev) => {
        const next = new Set(prev)
        next.delete(id)
        return next
      })
    }, REMOVE_ANIMATION_MS)
  }

  const toggleAccordion = (index) => {
    setActiveAccordion((prev) => (prev === index ? null : index))
  }

  return (
    <header>
      {/* Header Top */}
      <div className="header-top">
        <div className="container">
          <ul className="header-social-container">
            <li>
              <a href="#" className="social-link" aria-label="Facebook">
                <Facebook size={20} />
              </a>
            </li>
            <li>
              <a href="#" className="social-link" aria-label="Twitter">
                <Twitter size={20} />
              </a>
            </li>
            <li>
              <a href="#" className="social-link" aria-label="Instagram">
                <Instagram size={20} />
              </a>
            </li>
            <li>
              <a href="#" className="social-link" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
            </li>
          </ul>

          <div className="header-alert-news">
            <p>
              <b>Free Shipping</b> This Week Order Over - $55
            </p>
          </div>

          <div className="header-top-actions">
            <select name="currency">
              <option value="usd">USD $</option>
              <option value="eur">EUR €</option>
            </select>

            <select name="language">
              <option value="en-US">English</option>
              <option value="es-ES">Español</option>
              <option value="fr">Français</option>
            </select>
          </div>
        </div>
      </div>

      {/* Header Main */}
      <div className="header-main">
        <div className="container">
          <Link href="/" className="header-logo">
            <img
              src="/assets/images/logo/logo.svg"
              alt="Anon's logo"
              width="120"
              height="36"
            />
          </Link>

          <div className="header-search-container">
            <input
              type="search"
              name="search"
              className="search-field"
              placeholder="Enter your product name..."
            />
            <button className="search-btn" aria-label="Search">
              <Search size={22} />
            </button>
          </div>

          <div className="header-user-actions">
            <Link href="/login" className="action-btn" aria-label="Login or sign up">
              <User size={22} />
            </Link>

            <Link href="/wishlist" className="action-btn">
              <Heart size={22} className={wishlistCount > 0 ? 'fill-current' : ''} />
              <span className="count">{wishlistCount}</span>
            </Link>

            <CartDropdown
              open={cartDropdownOpen}
              onOpenChange={setCartDropdownOpen}
              onMouseEnter={handleCartAreaEnter}
              onMouseLeave={handleCartAreaLeave}
              cart={cart}
              total={total}
              count={count}
              removeFromCart={removeFromCart}
              updateQuantity={updateQuantity}
              exitingCartIds={exitingCartIds}
              onRemoveItem={handleRemoveFromCartDropdown}
            />
          </div>
        </div>
      </div>

      {/* Desktop Navigation */}
      <nav className="desktop-navigation-menu">
        <div className="container">
          <ul className="desktop-menu-category-list">
            <li className="menu-category">
              <Link href="/" className="menu-title">Home</Link>
            </li>

            <li className="menu-category">
              <a href="#" className="menu-title">Categories</a>

              <div className="dropdown-panel">
                <ul className="dropdown-panel-list">
                  <li className="menu-title"><a href="#">Electronics</a></li>
                  <li className="panel-list-item"><a href="#">Desktop</a></li>
                  <li className="panel-list-item"><a href="#">Laptop</a></li>
                  <li className="panel-list-item"><a href="#">Camera</a></li>
                  <li className="panel-list-item"><a href="#">Tablet</a></li>
                  <li className="panel-list-item"><a href="#">Headphone</a></li>
                  <li className="panel-list-item">
                    <a href="#">
                      <img
                        src="/assets/images/electronics-banner-1.jpg"
                        alt="headphone collection"
                        width="250"
                        height="119"
                      />
                    </a>
                  </li>
                </ul>

                <ul className="dropdown-panel-list">
                  <li className="menu-title"><a href="#">Men's</a></li>
                  <li className="panel-list-item"><a href="#">Formal</a></li>
                  <li className="panel-list-item"><a href="#">Casual</a></li>
                  <li className="panel-list-item"><a href="#">Sports</a></li>
                  <li className="panel-list-item"><a href="#">Jacket</a></li>
                  <li className="panel-list-item"><a href="#">Sunglasses</a></li>
                  <li className="panel-list-item">
                    <a href="#">
                      <img
                        src="/assets/images/mens-banner.jpg"
                        alt="men's fashion"
                        width="250"
                        height="119"
                      />
                    </a>
                  </li>
                </ul>

                <ul className="dropdown-panel-list">
                  <li className="menu-title"><a href="#">Women's</a></li>
                  <li className="panel-list-item"><a href="#">Formal</a></li>
                  <li className="panel-list-item"><a href="#">Casual</a></li>
                  <li className="panel-list-item"><a href="#">Perfume</a></li>
                  <li className="panel-list-item"><a href="#">Cosmetics</a></li>
                  <li className="panel-list-item"><a href="#">Bags</a></li>
                  <li className="panel-list-item">
                    <a href="#">
                      <img
                        src="/assets/images/womens-banner.jpg"
                        alt="women's fashion"
                        width="250"
                        height="119"
                      />
                    </a>
                  </li>
                </ul>

                <ul className="dropdown-panel-list">
                  <li className="menu-title"><a href="#">Electronics</a></li>
                  <li className="panel-list-item"><a href="#">Smart Watch</a></li>
                  <li className="panel-list-item"><a href="#">Smart TV</a></li>
                  <li className="panel-list-item"><a href="#">Keyboard</a></li>
                  <li className="panel-list-item"><a href="#">Mouse</a></li>
                  <li className="panel-list-item"><a href="#">Microphone</a></li>
                  <li className="panel-list-item">
                    <a href="#">
                      <img
                        src="/assets/images/electronics-banner-2.jpg"
                        alt="mouse collection"
                        width="250"
                        height="119"
                      />
                    </a>
                  </li>
                </ul>
              </div>
            </li>

            <li className="menu-category">
              <a href="#" className="menu-title">Men's</a>
              <ul className="dropdown-list">
                <li className="dropdown-item"><a href="#">Shirt</a></li>
                <li className="dropdown-item"><a href="#">Shorts &amp; Jeans</a></li>
                <li className="dropdown-item"><a href="#">Safety Shoes</a></li>
                <li className="dropdown-item"><a href="#">Wallet</a></li>
              </ul>
            </li>

            <li className="menu-category">
              <a href="#" className="menu-title">Women's</a>
              <ul className="dropdown-list">
                <li className="dropdown-item"><a href="#">Dress &amp; Frock</a></li>
                <li className="dropdown-item"><a href="#">Earrings</a></li>
                <li className="dropdown-item"><a href="#">Necklace</a></li>
                <li className="dropdown-item"><a href="#">Makeup Kit</a></li>
              </ul>
            </li>

            <li className="menu-category">
              <a href="#" className="menu-title">Jewelry</a>
              <ul className="dropdown-list">
                <li className="dropdown-item"><a href="#">Earrings</a></li>
                <li className="dropdown-item"><a href="#">Couple Rings</a></li>
                <li className="dropdown-item"><a href="#">Necklace</a></li>
                <li className="dropdown-item"><a href="#">Bracelets</a></li>
              </ul>
            </li>

            <li className="menu-category">
              <a href="#" className="menu-title">Perfume</a>
              <ul className="dropdown-list">
                <li className="dropdown-item"><a href="#">Clothes Perfume</a></li>
                <li className="dropdown-item"><a href="#">Deodorant</a></li>
                <li className="dropdown-item"><a href="#">Flower Fragrance</a></li>
                <li className="dropdown-item"><a href="#">Air Freshener</a></li>
              </ul>
            </li>

            <li className="menu-category">
              <Link href="/products" className="menu-title">Products</Link>
            </li>

            <li className="menu-category">
              <Link href="/blog" className="menu-title">Blog</Link>
            </li>

            <li className="menu-category">
              <a href="#" className="menu-title">Hot Offers</a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Mobile Bottom Navigation */}
      <div className="mobile-bottom-navigation">
        <button className="action-btn" onClick={onOpenMobileNav} aria-label="Menu">
          <Menu size={22} />
        </button>

        <Link href="/cart" className="action-btn">
          <ShoppingBag size={22} />
          <span className="count">{count}</span>
        </Link>

        <Link href="/" className="action-btn" aria-label="Home">
          <Home size={22} />
        </Link>

        <Link href="/wishlist" className="action-btn">
          <Heart size={22} className={wishlistCount > 0 ? 'fill-current' : ''} />
          <span className="count">{wishlistCount}</span>
        </Link>

        <Link href="/login" className="action-btn" aria-label="Đăng nhập">
          <User size={22} />
        </Link>
      </div>

      {/* Mobile Navigation Menu */}
      <nav className={`mobile-navigation-menu has-scrollbar${mobileNavOpen ? ' active' : ''}`}>
        <div className="menu-top">
          <h2 className="menu-title">Menu</h2>
          <button className="menu-close-btn" onClick={onCloseMobileNav} aria-label="Close menu">
            <X size={24} />
          </button>
        </div>

        <ul className="mobile-menu-category-list">
          <li className="menu-category">
            <Link href="/" className="menu-title">Home</Link>
          </li>

          <li className="menu-category">
            <button
              className={`accordion-menu${activeAccordion === 0 ? ' active' : ''}`}
              onClick={() => toggleAccordion(0)}
            >
              <p className="menu-title">Men's</p>
              <div>
                <Plus size={18} className="add-icon" />
                <Minus size={18} className="remove-icon" />
              </div>
            </button>
            <ul className={`submenu-category-list${activeAccordion === 0 ? ' active' : ''}`}>
              <li className="submenu-category"><a href="#" className="submenu-title">Shirt</a></li>
              <li className="submenu-category"><a href="#" className="submenu-title">Shorts &amp; Jeans</a></li>
              <li className="submenu-category"><a href="#" className="submenu-title">Safety Shoes</a></li>
              <li className="submenu-category"><a href="#" className="submenu-title">Wallet</a></li>
            </ul>
          </li>

          <li className="menu-category">
            <button
              className={`accordion-menu${activeAccordion === 1 ? ' active' : ''}`}
              onClick={() => toggleAccordion(1)}
            >
              <p className="menu-title">Women's</p>
              <div>
                <Plus size={18} className="add-icon" />
                <Minus size={18} className="remove-icon" />
              </div>
            </button>
            <ul className={`submenu-category-list${activeAccordion === 1 ? ' active' : ''}`}>
              <li className="submenu-category"><a href="#" className="submenu-title">Dress &amp; Frock</a></li>
              <li className="submenu-category"><a href="#" className="submenu-title">Earrings</a></li>
              <li className="submenu-category"><a href="#" className="submenu-title">Necklace</a></li>
              <li className="submenu-category"><a href="#" className="submenu-title">Makeup Kit</a></li>
            </ul>
          </li>

          <li className="menu-category">
            <button
              className={`accordion-menu${activeAccordion === 2 ? ' active' : ''}`}
              onClick={() => toggleAccordion(2)}
            >
              <p className="menu-title">Jewelry</p>
              <div>
                <Plus size={18} className="add-icon" />
                <Minus size={18} className="remove-icon" />
              </div>
            </button>
            <ul className={`submenu-category-list${activeAccordion === 2 ? ' active' : ''}`}>
              <li className="submenu-category"><a href="#" className="submenu-title">Earrings</a></li>
              <li className="submenu-category"><a href="#" className="submenu-title">Couple Rings</a></li>
              <li className="submenu-category"><a href="#" className="submenu-title">Necklace</a></li>
              <li className="submenu-category"><a href="#" className="submenu-title">Bracelets</a></li>
            </ul>
          </li>

          <li className="menu-category">
            <button
              className={`accordion-menu${activeAccordion === 3 ? ' active' : ''}`}
              onClick={() => toggleAccordion(3)}
            >
              <p className="menu-title">Perfume</p>
              <div>
                <Plus size={18} className="add-icon" />
                <Minus size={18} className="remove-icon" />
              </div>
            </button>
            <ul className={`submenu-category-list${activeAccordion === 3 ? ' active' : ''}`}>
              <li className="submenu-category"><a href="#" className="submenu-title">Clothes Perfume</a></li>
              <li className="submenu-category"><a href="#" className="submenu-title">Deodorant</a></li>
              <li className="submenu-category"><a href="#" className="submenu-title">Flower Fragrance</a></li>
              <li className="submenu-category"><a href="#" className="submenu-title">Air Freshener</a></li>
            </ul>
          </li>

          <li className="menu-category">
            <Link href="/products" className="menu-title">Products</Link>
          </li>

          <li className="menu-category">
            <Link href="/blog" className="menu-title">Blog</Link>
          </li>

          <li className="menu-category">
            <a href="#" className="menu-title">Hot Offers</a>
          </li>
        </ul>

        <div className="menu-bottom">
          <ul className="menu-category-list">
            <li className="menu-category">
              <button
                className={`accordion-menu${activeAccordion === 4 ? ' active' : ''}`}
                onClick={() => toggleAccordion(4)}
              >
                <p className="menu-title">Language</p>
                <ChevronRight size={18} className="caret-back" />
              </button>
              <ul className={`submenu-category-list${activeAccordion === 4 ? ' active' : ''}`}>
                <li className="submenu-category"><a href="#" className="submenu-title">English</a></li>
                <li className="submenu-category"><a href="#" className="submenu-title">Español</a></li>
                <li className="submenu-category"><a href="#" className="submenu-title">Français</a></li>
              </ul>
            </li>

            <li className="menu-category">
              <button
                className={`accordion-menu${activeAccordion === 5 ? ' active' : ''}`}
                onClick={() => toggleAccordion(5)}
              >
                <p className="menu-title">Currency</p>
                <ChevronRight size={18} className="caret-back" />
              </button>
              <ul className={`submenu-category-list${activeAccordion === 5 ? ' active' : ''}`}>
                <li className="submenu-category"><a href="#" className="submenu-title">USD $</a></li>
                <li className="submenu-category"><a href="#" className="submenu-title">EUR €</a></li>
              </ul>
            </li>
          </ul>

          <ul className="menu-social-container">
            <li>
              <a href="#" className="social-link" aria-label="Facebook">
                <Facebook size={20} />
              </a>
            </li>
            <li>
              <a href="#" className="social-link" aria-label="Twitter">
                <Twitter size={20} />
              </a>
            </li>
            <li>
              <a href="#" className="social-link" aria-label="Instagram">
                <Instagram size={20} />
              </a>
            </li>
            <li>
              <a href="#" className="social-link" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  )
}
