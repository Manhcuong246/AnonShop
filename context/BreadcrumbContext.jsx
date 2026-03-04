'use client'

import { createContext, useContext, useState, useCallback, useEffect } from 'react'
import { usePathname } from 'next/navigation'

const BreadcrumbContext = createContext(null)

function pathnameToDefaultItems(pathname) {
  if (!pathname || pathname === '/') return [{ label: 'Home' }]
  if (pathname === '/products') return [{ label: 'Home', href: '/' }, { label: 'Products' }]
  if (pathname === '/blog') return [{ label: 'Home', href: '/' }, { label: 'Blog' }]
  if (pathname.startsWith('/product/')) return [{ label: 'Home', href: '/' }, { label: 'Product' }]
  return [{ label: 'Home', href: '/' }]
}

export function BreadcrumbProvider({ children }) {
  const pathname = usePathname()
  const [items, setItems] = useState(() => pathnameToDefaultItems(pathname))

  useEffect(() => {
    setItems((prev) => {
      const next = pathnameToDefaultItems(pathname)
      return next
    })
  }, [pathname])

  const setBreadcrumb = useCallback((newItems) => {
    setItems(Array.isArray(newItems) ? newItems : [])
  }, [])

  return (
    <BreadcrumbContext.Provider value={{ items, setBreadcrumb }}>
      {children}
    </BreadcrumbContext.Provider>
  )
}

export function useBreadcrumb() {
  const ctx = useContext(BreadcrumbContext)
  if (!ctx) throw new Error('useBreadcrumb must be used inside BreadcrumbProvider')
  return ctx
}
