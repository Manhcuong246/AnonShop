'use client'

import { useState } from 'react'
import Modal from '../components/Modal'
import Toast from '../components/Toast'
import Banner from '../components/Banner'
import Category from '../components/Category'
import ProductContainer from '../components/ProductContainer'
import TestimonialSection from '../components/TestimonialSection'
import Blog from '../components/Blog'

export default function Home() {
  const [modalClosed, setModalClosed] = useState(false)
  const [toastClosed, setToastClosed] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <>
      <Modal closed={modalClosed} onClose={() => setModalClosed(true)} />
      <Toast closed={toastClosed} onClose={() => setToastClosed(true)} />

      <Banner />
      <Category />
      <ProductContainer
        sidebarOpen={sidebarOpen}
        onCloseSidebar={() => setSidebarOpen(false)}
      />
      <TestimonialSection />
      <Blog />
    </>
  )
}
