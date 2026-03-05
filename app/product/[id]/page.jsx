'use client'

import { useEffect } from 'react'
import { useParams, notFound } from 'next/navigation'
import { getProductById, getSuggestedProducts, categories } from '../../../data/products'
import ProductCard from '../../../components/ProductCard'
import { useBreadcrumb } from '../../../context/BreadcrumbContext'
import { ProductDetail1 } from '../../../components/product-detail1'
import '../../../styles/product-detail.css'

export default function ProductDetailPage() {
  const params = useParams()
  const product = getProductById(params.id)
  const { setBreadcrumb } = useBreadcrumb()

  if (!product) notFound()

  const categoryLabel = categories.find((c) => c.value === product.category)?.label || product.category

  useEffect(() => {
    setBreadcrumb([
      { label: 'Home', href: '/' },
      { label: categoryLabel, href: '/products' },
      { label: product.name },
    ])
  }, [product, categoryLabel, setBreadcrumb])

  const suggested = getSuggestedProducts(product.id, 8)

  return (
    <div className="product-detail-page">
      <div className="product-detail-wrapper">
        <ProductDetail1 product={product} />
        {suggested.length > 0 && (
          <section className="container py-12">
            <h2 className="mb-6 text-2xl font-bold">You may also like</h2>
            <div className="product-grid">
              {suggested.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
