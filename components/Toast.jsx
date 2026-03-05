'use client'

import { X } from 'lucide-react'

export default function Toast({ closed, onClose }) {
  return (
    <div className={`notification-toast${closed ? ' closed' : ''}`}>
      <button className="toast-close-btn" onClick={onClose} aria-label="Close">
        <X size={20} />
      </button>

      <div className="toast-banner">
        <img
          src="/assets/images/products/jewellery-1.jpg"
          alt="Rose Gold Earrings"
          width="80"
          height="70"
        />
      </div>

      <div className="toast-detail">
        <p className="toast-message">Someone in new just bought</p>
        <p className="toast-title">Rose Gold Earrings</p>
        <p className="toast-meta">
          <time dateTime="PT2M">2 Minutes</time> ago
        </p>
      </div>
    </div>
  )
}
