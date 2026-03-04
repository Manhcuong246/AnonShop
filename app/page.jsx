'use client'

import { useState } from 'react'
import Modal from '../components/Modal'
import Toast from '../components/Toast'
import Header from '../components/Header'
import Banner from '../components/Banner'
import Category from '../components/Category'
import ProductContainer from '../components/ProductContainer'
import TestimonialSection from '../components/TestimonialSection'
import Blog from '../components/Blog'
import Footer from '../components/Footer'

export default function Home() {
  const [modalClosed, setModalClosed] = useState(false)
  const [toastClosed, setToastClosed] = useState(false)
  const [overlayActive, setOverlayActive] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const openMobileNav = () => {
    setMobileNavOpen(true)
    setOverlayActive(true)
  }

  const closeMobileNav = () => {
    setMobileNavOpen(false)
    setOverlayActive(false)
  }

  const openSidebar = () => {
    setSidebarOpen(true)
    setOverlayActive(true)
  }

  const closeSidebar = () => {
    setSidebarOpen(false)
    setOverlayActive(false)
  }

  const handleOverlayClick = () => {
    setMobileNavOpen(false)
    setSidebarOpen(false)
    setOverlayActive(false)
  }

  return (
    <>
      <div
        className={`overlay${overlayActive ? ' active' : ''}`}
        onClick={handleOverlayClick}
      />

      <Modal closed={modalClosed} onClose={() => setModalClosed(true)} />
      <Toast closed={toastClosed} onClose={() => setToastClosed(true)} />

      <Header
        mobileNavOpen={mobileNavOpen}
        onOpenMobileNav={openMobileNav}
        onCloseMobileNav={closeMobileNav}
        onOpenSidebar={openSidebar}
      />

      <main>
        <Banner />
        <Category />
        <ProductContainer
          sidebarOpen={sidebarOpen}
          onCloseSidebar={closeSidebar}
        />
        <TestimonialSection />
        <Blog />
      </main>

      <Footer />
    </>
  )
}
