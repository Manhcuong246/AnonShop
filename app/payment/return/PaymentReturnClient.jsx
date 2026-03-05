'use client'

import { useMemo } from 'react'
import Link from 'next/link'

export default function PaymentReturnClient({ searchParams }) {
  const result = useMemo(() => {
    if (!searchParams || typeof searchParams !== 'object') {
      return { valid: false, success: false, message: 'No return data.' }
    }
    const vnp_ResponseCode = searchParams.vnp_ResponseCode
    const vnp_TransactionStatus = searchParams.vnp_TransactionStatus
    const vnp_Amount = searchParams.vnp_Amount
    const vnp_TxnRef = searchParams.vnp_TxnRef
    const vnp_TransactionNo = searchParams.vnp_TransactionNo

    const success = vnp_ResponseCode === '00' && vnp_TransactionStatus === '00'
    const amount = vnp_Amount ? (Number(vnp_Amount) / 100).toLocaleString('vi-VN') : ''

    return {
      valid: true,
      success,
      message: success
        ? 'Payment successful.'
        : `Payment failed. Response code: ${vnp_ResponseCode || 'N/A'}`,
      orderId: vnp_TxnRef,
      transactionNo: vnp_TransactionNo,
      amount: amount ? `${amount} VND` : '',
    }
  }, [searchParams])

  return (
    <div className="cart-page__header" style={{ maxWidth: '560px', margin: '2rem auto', textAlign: 'center' }}>
      <h1 className="cart-page__title">
        {result.success ? 'Payment successful' : 'Payment result'}
      </h1>
      <p className="cart-page__meta" style={{ marginBottom: '1rem' }}>
        {result.message}
      </p>
      {result.valid && (
        <div style={{ textAlign: 'left', marginBottom: '1.5rem', padding: '1rem', background: 'var(--cultured)', borderRadius: 'var(--border-radius-md)' }}>
          {result.orderId && <p><strong>Order ID:</strong> {result.orderId}</p>}
          {result.transactionNo && <p><strong>VNPay transaction:</strong> {result.transactionNo}</p>}
          {result.amount && <p><strong>Amount:</strong> {result.amount}</p>}
        </div>
      )}
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link href="/products" className="cart-page__btn cart-page__btn--primary">
          Continue shopping
        </Link>
        <Link href="/cart" className="cart-page__btn cart-page__btn--secondary">
          View cart
        </Link>
      </div>
    </div>
  )
}
