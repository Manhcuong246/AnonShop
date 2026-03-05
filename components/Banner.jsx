'use client'

import { useState, useEffect, useCallback } from 'react'

const slides = [
  {
    img: '/assets/images/banner-1.jpg',
    alt: "women's latest fashion sale",
    subtitle: 'Trending item',
    title: "Women's latest fashion sale",
    priceText: <>starting at $ <b>20</b>.00</>,
  },
  {
    img: '/assets/images/banner-2.jpg',
    alt: 'modern sunglasses',
    subtitle: 'Trending accessories',
    title: 'Modern sunglasses',
    priceText: <>starting at $ <b>15</b>.00</>,
  },
  {
    img: '/assets/images/banner-3.jpg',
    alt: 'new fashion summer sale',
    subtitle: 'Sale Offer',
    title: 'New fashion summer sale',
    priceText: <>starting at $ <b>29</b>.99</>,
  },
]

export default function Banner() {
  const [current, setCurrent] = useState(0)

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % slides.length)
  }, [])

  const prev = () => {
    setCurrent((c) => (c - 1 + slides.length) % slides.length)
  }

  useEffect(() => {
    const timer = setInterval(next, 4000)
    return () => clearInterval(timer)
  }, [next])

  return (
    <div className="banner">
      <div className="container">
        <div style={{ position: 'relative', borderRadius: 'var(--border-radius-md)', overflow: 'hidden' }}>

          {/* Slides */}
          <div
            className="slider-container"
            style={{
              transform: `translateX(-${current * 100}%)`,
              transition: 'transform 0.5s ease-in-out',
              overflow: 'visible',
              gap: 0,
              scrollSnapType: 'none',
            }}
          >
            {slides.map((slide, i) => (
              <div className="slider-item" key={i}>
                <img src={slide.img} alt={slide.alt} className="banner-img" />
                <div className="banner-content">
                  <p className="banner-subtitle">{slide.subtitle}</p>
                  <h2 className="banner-title">{slide.title}</h2>
                  <p className="banner-text">{slide.priceText}</p>
                  <a href="#" className="banner-btn">Shop now</a>
                </div>
              </div>
            ))}
          </div>

          {/* Prev button - chỉ 2 ký tự, không vỏ bọc, z-index thấp */}
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="slider-nav-btn slider-nav-btn--prev"
          >
            ‹
          </button>

          {/* Next button - chỉ 2 ký tự, không vỏ bọc, z-index thấp */}
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="slider-nav-btn slider-nav-btn--next"
          >
            ›
          </button>

          {/* Dot indicators */}
          <div className="slider-dots">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Go to slide ${i + 1}`}
                style={{
                  width: current === i ? '24px' : '8px',
                  height: '8px',
                  borderRadius: '4px',
                  border: 'none',
                  background: current === i ? 'var(--salmon-pink)' : 'hsla(0,0%,100%,0.7)',
                  cursor: 'pointer',
                  padding: 0,
                  transition: 'all 0.3s ease',
                }}
              />
            ))}
          </div>

        </div>
      </div>
    </div>
  )
}
