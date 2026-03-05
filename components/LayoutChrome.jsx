'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'
import Header from './Header'
import Footer from './Footer'
import Breadcrumb from './Breadcrumb'
import { useBreadcrumb } from '../context/BreadcrumbContext'

export default function LayoutChrome({ children }) {
  const pathname = usePathname()
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [overlayActive, setOverlayActive] = useState(false)
  const { items } = useBreadcrumb()
  const showBreadcrumb = pathname !== '/'

  const closeOverlay = () => {
    setMobileNavOpen(false)
    setOverlayActive(false)
  }

  const isAuthPage = pathname === '/login' || pathname === '/register'

  return (
    <div className="layout-chrome">
      {!isAuthPage && (
        <>
          <div
            className={`overlay${overlayActive ? ' active' : ''}`}
            onClick={closeOverlay}
            aria-hidden="true"
          />
          <Header
            mobileNavOpen={mobileNavOpen}
            onOpenMobileNav={() => {
              setMobileNavOpen(true)
              setOverlayActive(true)
            }}
            onCloseMobileNav={() => {
              setMobileNavOpen(false)
              setOverlayActive(false)
            }}
          />
          {showBreadcrumb && <Breadcrumb items={items} />}
        </>
      )}
      <main className={isAuthPage ? 'main--auth' : ''}>{children}</main>
      {!isAuthPage && <Footer />}
    </div>
  )
}
