'use client'

import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { CartProvider } from '../context/CartContext'
import { BreadcrumbProvider } from '../context/BreadcrumbContext'
import CartSidebar from '../components/CartSidebar'

export default function Providers({ children }) {
  return (
    <CartProvider>
      <BreadcrumbProvider>
        {children}
        <CartSidebar />
        <ToastContainer position="bottom-right" autoClose={3000} theme="light" />
      </BreadcrumbProvider>
    </CartProvider>
  )
}
