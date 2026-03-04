'use client'

import { useCart } from '../context/CartContext'

export default function CartSidebar() {
  const { cart, cartOpen, setCartOpen, removeFromCart, updateQuantity, total, count } = useCart()

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-[200] transition-opacity duration-300 ${
          cartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{ background: 'rgba(0,0,0,0.5)' }}
        onClick={() => setCartOpen(false)}
      />

      {/* Sidebar panel */}
      <div
        className={`fixed top-0 right-0 h-full z-[201] flex flex-col bg-white shadow-2xl transition-transform duration-300 ease-in-out ${
          cartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ width: 'min(420px, 100vw)' }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-4 border-b"
          style={{ borderColor: '#e5e7eb' }}
        >
          <div className="flex items-center gap-3">
            <ion-icon name="bag-handle-outline" style={{ fontSize: '22px', color: 'hsl(353,100%,78%)' }}></ion-icon>
            <h2 className="font-semibold text-lg" style={{ color: 'hsl(0,0%,13%)', fontFamily: 'Poppins, sans-serif' }}>
              Giỏ hàng
              {count > 0 && (
                <span
                  className="ml-2 text-sm font-bold px-2 py-0.5 rounded-full text-white"
                  style={{ background: 'hsl(353,100%,78%)' }}
                >
                  {count}
                </span>
              )}
            </h2>
          </div>
          <button
            onClick={() => setCartOpen(false)}
            className="flex items-center justify-center rounded-full w-9 h-9 transition-colors"
            style={{ background: 'hsl(0,0%,93%)' }}
            onMouseEnter={(e) => (e.currentTarget.style.background = '#d1d5db')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'hsl(0,0%,93%)')}
          >
            <ion-icon name="close-outline" style={{ fontSize: '20px' }}></ion-icon>
          </button>
        </div>

        {/* Items list */}
        <div className="flex-1 overflow-y-auto px-5 py-4" style={{ gap: '16px', display: 'flex', flexDirection: 'column' }}>
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center" style={{ color: '#9ca3af' }}>
              <ion-icon name="cart-outline" style={{ fontSize: '72px', marginBottom: '16px', color: '#d1d5db' }}></ion-icon>
              <p className="text-lg font-medium mb-1" style={{ color: 'hsl(0,0%,13%)', fontFamily: 'Poppins, sans-serif' }}>
                Giỏ hàng trống
              </p>
              <p className="text-sm mb-6" style={{ color: '#6b7280' }}>Thêm sản phẩm để bắt đầu mua sắm</p>
              <button
                onClick={() => setCartOpen(false)}
                className="px-6 py-2.5 rounded-lg text-white text-sm font-semibold transition-opacity hover:opacity-90"
                style={{ background: 'hsl(353,100%,78%)', fontFamily: 'Poppins, sans-serif' }}
              >
                Tiếp tục mua sắm
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onRemove={() => removeFromCart(item.id)}
                onUpdateQty={(qty) => updateQuantity(item.id, qty)}
              />
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="px-5 py-4 border-t" style={{ borderColor: '#e5e7eb' }}>
            {/* Subtotal */}
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm" style={{ color: '#6b7280', fontFamily: 'Poppins' }}>Tạm tính</span>
              <span className="text-base font-bold" style={{ color: 'hsl(353,100%,78%)', fontFamily: 'Poppins' }}>
                ${total.toFixed(2)}
              </span>
            </div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm" style={{ color: '#6b7280', fontFamily: 'Poppins' }}>Vận chuyển</span>
              <span className="text-sm font-medium" style={{ color: 'hsl(152,51%,52%)', fontFamily: 'Poppins' }}>
                {total > 55 ? 'Miễn phí' : '$5.00'}
              </span>
            </div>
            {total < 55 && (
              <div
                className="text-xs text-center mb-3 px-3 py-2 rounded-lg"
                style={{ background: 'hsl(0,0%,93%)', color: '#374151', fontFamily: 'Poppins' }}
              >
                Mua thêm <b style={{ color: 'hsl(353,100%,78%)' }}>${(55 - total).toFixed(2)}</b> để được miễn phí vận chuyển!
              </div>
            )}
            <div
              className="flex items-center justify-between pt-3 mb-4 border-t"
              style={{ borderColor: '#e5e7eb' }}
            >
              <span className="font-semibold" style={{ fontFamily: 'Poppins', color: 'hsl(0,0%,13%)' }}>Tổng cộng</span>
              <span className="text-xl font-bold" style={{ color: 'hsl(353,100%,78%)', fontFamily: 'Poppins' }}>
                ${(total + (total > 55 ? 0 : 5)).toFixed(2)}
              </span>
            </div>

            <button
              className="w-full py-3 rounded-xl text-white font-semibold text-sm transition-opacity hover:opacity-90 mb-2"
              style={{ background: 'hsl(0,0%,13%)', fontFamily: 'Poppins' }}
            >
              Thanh toán ngay
            </button>
            <button
              onClick={() => setCartOpen(false)}
              className="w-full py-2.5 rounded-xl text-sm font-medium transition-colors border"
              style={{
                borderColor: 'hsl(353,100%,78%)',
                color: 'hsl(353,100%,78%)',
                fontFamily: 'Poppins',
                background: 'transparent',
              }}
            >
              Tiếp tục mua sắm
            </button>
          </div>
        )}
      </div>
    </>
  )
}

function CartItem({ item, onRemove, onUpdateQty }) {
  return (
    <div
      className="flex gap-3 p-3 rounded-xl border"
      style={{ borderColor: '#e5e7eb', background: '#fafafa' }}
    >
      <img
        src={item.image}
        alt={item.name}
        className="rounded-lg object-cover flex-shrink-0"
        style={{ width: '72px', height: '72px' }}
      />
      <div className="flex-1 min-w-0">
        <h4
          className="text-sm font-medium leading-tight mb-1 line-clamp-2"
          style={{ color: 'hsl(0,0%,13%)', fontFamily: 'Poppins' }}
        >
          {item.name}
        </h4>
        <div className="flex items-center justify-between">
          <span className="text-sm font-bold" style={{ color: 'hsl(353,100%,78%)', fontFamily: 'Poppins' }}>
            ${item.price}
          </span>
          <span className="text-xs" style={{ color: '#9ca3af', fontFamily: 'Poppins' }}>
            x{item.quantity} = <b>${(item.price * item.quantity).toFixed(2)}</b>
          </span>
        </div>
        <div className="flex items-center justify-between mt-2">
          {/* Quantity controls */}
          <div
            className="flex items-center rounded-lg overflow-hidden border"
            style={{ borderColor: '#e5e7eb' }}
          >
            <button
              onClick={() => onUpdateQty(item.quantity - 1)}
              className="w-7 h-7 flex items-center justify-center text-base font-bold transition-colors hover:bg-gray-100"
              style={{ color: '#374151' }}
            >
              −
            </button>
            <span
              className="w-8 text-center text-sm font-semibold"
              style={{ color: 'hsl(0,0%,13%)', fontFamily: 'Poppins' }}
            >
              {item.quantity}
            </span>
            <button
              onClick={() => onUpdateQty(item.quantity + 1)}
              className="w-7 h-7 flex items-center justify-center text-base font-bold transition-colors hover:bg-gray-100"
              style={{ color: '#374151' }}
            >
              +
            </button>
          </div>

          {/* Remove */}
          <button
            onClick={onRemove}
            className="flex items-center justify-center w-7 h-7 rounded-lg transition-colors"
            style={{ background: '#fee2e2' }}
            onMouseEnter={(e) => (e.currentTarget.style.background = '#fca5a5')}
            onMouseLeave={(e) => (e.currentTarget.style.background = '#fee2e2')}
          >
            <ion-icon name="trash-outline" style={{ fontSize: '14px', color: '#ef4444' }}></ion-icon>
          </button>
        </div>
      </div>
    </div>
  )
}
