/**
 * In-memory store cho đơn hàng VNPay (demo).
 * Production: thay bằng DB (lưu khi tạo URL, cập nhật khi IPN).
 *
 * Trạng thái: 'pending' | 'success' | 'failed'
 */

const orders = new Map()

export function savePendingOrder(orderId, amountVND, metadata = {}) {
  orders.set(orderId, {
    orderId,
    amountVND,
    status: 'pending',
    createdAt: Date.now(),
    ...metadata,
  })
  return orders.get(orderId)
}

export function getOrder(orderId) {
  return orders.get(orderId) || null
}

export function updateOrderStatus(orderId, status, vnpData = {}) {
  const order = orders.get(orderId)
  if (!order) return null
  order.status = status
  order.updatedAt = Date.now()
  Object.assign(order, vnpData)
  return order
}

export function getOrderStatus(orderId) {
  const order = orders.get(orderId)
  return order ? order.status : null
}
