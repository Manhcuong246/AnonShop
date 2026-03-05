import { NextResponse } from 'next/server'
import crypto from 'crypto'
import { savePendingOrder } from '../../../../lib/vnpay-orders'
import { checkRateLimit, getClientIdentifier } from '../../../../lib/rate-limit'

const AMOUNT_MIN_VND = 1000
const AMOUNT_MAX_VND = 500_000_000
const ORDER_ID_REGEX = /^ORD\d{10,20}$/
const ORDER_INFO_MAX_LEN = 255
const BANK_CODES = ['', 'VNBANK', 'VNPAYQR', 'VNMART', 'INTCARD']
const LANGUAGES = ['vn', 'en']

/**
 * sortObject - Giống hệt logic trong vnpay_nodejs/routes/order.js
 * Keys sort theo encodeURIComponent(key), value = encodeURIComponent(value).replace(/%20/g, '+')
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

/**
 * Format date yyyyMMddHHmmss, timezone GMT+7 (như moment với TZ Asia/Ho_Chi_Minh)
 */
function formatVNPayDate(date) {
  const s = date.toLocaleString('sv-SE', {
    timeZone: 'Asia/Ho_Chi_Minh',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  })
  return s.replace(/[-:\s]/g, '').slice(0, 14)
}

export async function POST(request) {
  const clientId = getClientIdentifier(request)
  const rate = checkRateLimit(`vnpay:${clientId}`)
  if (!rate.allowed) {
    return NextResponse.json(
      { error: 'Too many requests. Try again later.' },
      { status: 429 }
    )
  }

  try {
    const body = await request.json()
    const rawAmount = body.amount
    const orderId = typeof body.orderId === 'string' ? body.orderId.trim() : String(body.orderId || '').trim()
    let orderInfo = typeof body.orderInfo === 'string' ? body.orderInfo : 'Thanh toan don hang'
    const orderType = body.orderType === 'other' ? 'other' : 'other'
    let bankCode = typeof body.bankCode === 'string' ? body.bankCode.trim() : ''
    let language = body.language === 'en' ? 'en' : 'vn'

    const amountNum = Number(rawAmount)
    if (!Number.isFinite(amountNum) || amountNum < AMOUNT_MIN_VND || amountNum > AMOUNT_MAX_VND) {
      return NextResponse.json(
        { error: 'Invalid amount.' },
        { status: 400 }
      )
    }
    if (!ORDER_ID_REGEX.test(orderId)) {
      return NextResponse.json(
        { error: 'Invalid order ID format.' },
        { status: 400 }
      )
    }
    orderInfo = orderInfo.slice(0, ORDER_INFO_MAX_LEN)
    if (!BANK_CODES.includes(bankCode)) bankCode = ''
    if (!LANGUAGES.includes(language)) language = 'vn'

    const tmnCode = process.env.VNPAY_TMN_CODE
    const secretKey = process.env.VNPAY_HASH_SECRET
    const vnpUrl = process.env.VNPAY_URL
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

    if (!tmnCode || !secretKey || !vnpUrl) {
      return NextResponse.json(
        { error: 'Payment service is temporarily unavailable.' },
        { status: 500 }
      )
    }

    const returnUrl = `${appUrl}/payment/return`

    const date = new Date()
    const createDate = formatVNPayDate(date)
    const expireDate = formatVNPayDate(new Date(date.getTime() + 60 * 60 * 1000))

    const forwarded = request.headers.get('x-forwarded-for')
    const ipAddr = forwarded ? forwarded.split(',')[0].trim() : '127.0.0.1'

    const amountx100 = Math.round(amountNum) * 100
    savePendingOrder(orderId, amountx100, { orderInfo })

    const vnp_Params = {
      vnp_Version: '2.1.0',
      vnp_Command: 'pay',
      vnp_TmnCode: tmnCode,
      vnp_Amount: amountx100,
      vnp_CurrCode: 'VND',
      vnp_TxnRef: String(orderId),
      vnp_OrderInfo: orderInfo,
      vnp_OrderType: orderType,
      vnp_Locale: language === 'en' ? 'en' : 'vn',
      vnp_ReturnUrl: returnUrl,
      vnp_IpAddr: ipAddr,
      vnp_CreateDate: createDate,
      vnp_ExpireDate: expireDate,
    }

    if (bankCode) {
      vnp_Params.vnp_BankCode = bankCode
    }

    // Giống vnpay_nodejs: sortObject rồi querystring với encode: false
    const sortedParams = sortObject(vnp_Params)
    const signData = Object.entries(sortedParams)
      .map(([k, v]) => `${k}=${v}`)
      .join('&')

    const hmac = crypto.createHmac('sha512', secretKey)
    const signed = hmac.update(Buffer.from(signData, 'utf-8')).digest('hex')

    sortedParams['vnp_SecureHash'] = signed
    const queryString = Object.entries(sortedParams)
      .map(([k, v]) => `${k}=${v}`)
      .join('&')

    const paymentUrl = `${vnpUrl}?${queryString}`

    return NextResponse.json({ code: '00', message: 'success', data: paymentUrl })
  } catch (e) {
    console.error('VNPay create-payment error:', e)
    return NextResponse.json(
      { error: 'Unable to create payment. Please try again.' },
      { status: 500 }
    )
  }
}
