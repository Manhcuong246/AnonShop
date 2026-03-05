'use client'

import Link from 'next/link'

/**
 * @param {{ items: Array<{ label: string, href?: string | null }> }} props
 */
export default function Breadcrumb({ items }) {
  if (!items?.length) return null
  const lastIndex = items.length - 1

  return (
    <div className="breadcrumb-bar">
      <div className="breadcrumb-container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
        {items.map((item, index) => {
          const isLast = index === lastIndex || !item.href
          return (
            <span key={index} className="breadcrumb-item">
              {index > 0 && <span className="sep">/</span>}
              {item.href && !isLast ? (
                <Link href={item.href}>{item.label}</Link>
              ) : (
                <span className="current">{item.label}</span>
              )}
            </span>
          )
        })}
        </nav>
      </div>
    </div>
  )
}
