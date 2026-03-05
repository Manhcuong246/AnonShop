'use client'

import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { CartProvider } from '../context/CartContext'
import { BreadcrumbProvider } from '../context/BreadcrumbContext'

export default function Providers({ children }) {
  return (
    <CartProvider>
      <BreadcrumbProvider>
        {children}
        <ToastContainer position="top-right" autoClose={3000} theme="light" />
      </BreadcrumbProvider>
    </CartProvider>
  )
}
