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
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { items } = useBreadcrumb()
  const showBreadcrumb = pathname !== '/'

  const closeOverlay = () => {
    setMobileNavOpen(false)
    setSidebarOpen(false)
    setOverlayActive(false)
  }

  return (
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
        onOpenSidebar={() => {
          setSidebarOpen(true)
          setOverlayActive(true)
        }}
      />
      {showBreadcrumb && <Breadcrumb items={items} />}
      <main>{children}</main>
      <Footer />
    </>
  )
}
