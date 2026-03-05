import PaymentReturnClient from './PaymentReturnClient'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Payment result | Anon',
  description: 'VNPay transaction result',
}

export default function PaymentReturnPage({ searchParams }) {
  return (
    <section className="cart-page">
      <div className="container">
        <PaymentReturnClient searchParams={searchParams} />
      </div>
    </section>
  )
}
