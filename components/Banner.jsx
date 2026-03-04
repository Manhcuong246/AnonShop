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

          {/* Prev button */}
          <button
            onClick={prev}
            aria-label="Previous slide"
            style={{
              position: 'absolute',
              top: '50%',
              left: '12px',
              transform: 'translateY(-50%)',
              background: 'hsla(0,0%,100%,0.75)',
              border: 'none',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 10,
              fontSize: '20px',
              transition: 'background 0.2s',
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'hsla(0,0%,100%,1)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'hsla(0,0%,100%,0.75)')}
          >
            <ion-icon name="chevron-back-outline"></ion-icon>
          </button>

          {/* Next button */}
          <button
            onClick={next}
            aria-label="Next slide"
            style={{
              position: 'absolute',
              top: '50%',
              right: '12px',
              transform: 'translateY(-50%)',
              background: 'hsla(0,0%,100%,0.75)',
              border: 'none',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 10,
              fontSize: '20px',
              transition: 'background 0.2s',
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'hsla(0,0%,100%,1)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'hsla(0,0%,100%,0.75)')}
          >
            <ion-icon name="chevron-forward-outline"></ion-icon>
          </button>

          {/* Dot indicators */}
          <div
            style={{
              position: 'absolute',
              bottom: '14px',
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              gap: '8px',
              zIndex: 10,
            }}
          >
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
