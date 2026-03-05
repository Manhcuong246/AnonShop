import { NextResponse } from 'next/server'
import crypto from 'crypto'
import { getOrder, updateOrderStatus } from '../../../../lib/vnpay-orders'

/**
 * sortObject - Giống vnpay_nodejs/routes/order.js (dùng khi verify chữ ký từ VNPay)
 */
function sortObject(obj) {
  const sorted = {}
  const str = []
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      str.push(encodeURIComponent(key))
    }
  }
  str.sort()
  for (let i = 0; i < str.length; i++) {
    const origKey = decodeURIComponent(str[i])
    const val = obj[origKey]
    if (val !== '' && val !== null && val !== undefined) {
      sorted[str[i]] = encodeURIComponent(val).replace(/%20/g, '+')
    }
  }
  return sorted
}

export async function GET(request) {
  const secretKey = process.env.VNPAY_HASH_SECRET
  if (!secretKey) {
    return NextResponse.json(
      { RspCode: '99', Message: 'Config error' },
      { status: 200 }
    )
  }

  const { searchParams } = new URL(request.url)
  const vnp_Params = {}
  searchParams.forEach((value, key) => {
    if (key.startsWith('vnp_')) {
      vnp_Params[key] = value
    }
  })

  const secureHash = vnp_Params.vnp_SecureHash
  delete vnp_Params.vnp_SecureHash
  delete vnp_Params.vnp_SecureHashType

  const sortedParams = sortObject(vnp_Params)
  const signData = Object.entries(sortedParams)
    .map(([k, v]) => `${k}=${v}`)
    .join('&')
  const hmac = crypto.createHmac('sha512', secretKey)
  const signed = hmac.update(Buffer.from(signData, 'utf-8')).digest('hex')

  if (secureHash !== signed) {
    return NextResponse.json(
      { RspCode: '97', Message: 'Checksum failed' },
      { status: 200 }
    )
  }

  const orderId = sortedParams.vnp_TxnRef ?? vnp_Params.vnp_TxnRef
  const rspCode = sortedParams.vnp_ResponseCode ?? vnp_Params.vnp_ResponseCode
  const amountFromVNPay = Number(vnp_Params.vnp_Amount) || 0

  const order = getOrder(orderId)
  const checkOrderId = !!order
  const checkAmount = order ? order.amountVND === amountFromVNPay : false
  const paymentStatus = order ? order.status : null

  if (!checkOrderId) {
    return NextResponse.json({ RspCode: '01', Message: 'Order not found' }, { status: 200 })
  }
  if (!checkAmount) {
    return NextResponse.json({ RspCode: '04', Message: 'Amount invalid' }, { status: 200 })
  }
  if (paymentStatus !== 'pending') {
    return NextResponse.json(
      { RspCode: '02', Message: 'This order has been updated to the payment status' },
      { status: 200 }
    )
  }

  const newStatus = rspCode === '00' ? 'success' : 'failed'
  updateOrderStatus(orderId, newStatus, {
    vnp_TransactionNo: vnp_Params.vnp_TransactionNo,
    vnp_ResponseCode: rspCode,
    vnp_PayDate: vnp_Params.vnp_PayDate,
  })

  return NextResponse.json({ RspCode: '00', Message: 'Success' }, { status: 200 })
}
