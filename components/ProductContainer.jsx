'use client'

import Sidebar from './Sidebar'
import ProductMinimal from './ProductMinimal'
import ProductFeatured from './ProductFeatured'
import ProductGrid from './ProductGrid'

export default function ProductContainer({ sidebarOpen, onCloseSidebar }) {
  return (
    <div className="product-container">
      <div className="container">
        <Sidebar sidebarOpen={sidebarOpen} onCloseSidebar={onCloseSidebar} />

        <div className="product-box">
          <ProductMinimal />
          <ProductFeatured />
          <ProductGrid />
        </div>
      </div>
    </div>
  )
}
