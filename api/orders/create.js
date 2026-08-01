import { getSku } from '../_catalog.js'
import { appUrl, json, orderId, publicToken, readJson, supabase } from '../_lib.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') return json(res, 405, { error: 'Method not allowed' })
  try {
    const body = await readJson(req)
    const item = getSku(body.sku)
    const customer = body.customer || {}
    if (!item) return json(res, 400, { error: 'SKU tidak ditemukan' })
    if (!customer.name || !customer.email || !customer.phone) return json(res, 400, { error: 'Nama, email, dan WhatsApp wajib diisi' })
    if (!/^\S+@\S+\.\S+$/.test(customer.email)) return json(res, 400, { error: 'Format email tidak valid' })
    const slug = process.env.PAKASIR_PROJECT_SLUG
    if (!slug) return json(res, 503, { error: 'Pakasir belum dikonfigurasi' })

    const id = orderId()
    const token = publicToken()
    await supabase('orders', {
      method: 'POST',
      headers: { Prefer: 'return=minimal' },
      body: JSON.stringify({
        order_id: id,
        public_token: token,
        sku: body.sku,
        product_name: item.product,
        variant_name: item.variant,
        amount: item.amount,
        customer_name: String(customer.name).trim().slice(0, 120),
        customer_email: String(customer.email).trim().toLowerCase().slice(0, 180),
        customer_phone: String(customer.phone).trim().slice(0, 30),
        source: body.source || 'website',
        source_post_id: body.source_post_id || null,
        status: 'PENDING_PAYMENT',
      }),
    })

    const redirect = `${appUrl()}/order?token=${encodeURIComponent(token)}`
    const paymentUrl = `https://pakasir.zone.id/pay/${encodeURIComponent(slug)}/${item.amount}?order_id=${encodeURIComponent(id)}&redirect=${encodeURIComponent(redirect)}`
    return json(res, 200, { order_id: id, payment_url: paymentUrl, status_url: redirect })
  } catch (error) {
    console.error(error)
    return json(res, error instanceof SyntaxError ? 400 : 500, { error: error instanceof SyntaxError ? 'JSON tidak valid' : 'Order gagal dibuat' })
  }
}
