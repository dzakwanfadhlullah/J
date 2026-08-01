import { json, readJson, supabase } from '../_lib.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') return json(res, 405, { error: 'Method not allowed' })
  try {
    const event = await readJson(req)
    if (event.status !== 'completed') return json(res, 200, { received: true, ignored: true })
    const orderId = String(event.order_id || '')
    const amount = Number(event.amount)
    if (!orderId || !Number.isFinite(amount)) return json(res, 400, { error: 'Webhook tidak valid' })

    const rows = await supabase(`orders?order_id=eq.${encodeURIComponent(orderId)}&select=*&limit=1`)
    const order = rows?.[0]
    if (!order) return json(res, 404, { error: 'Order tidak ditemukan' })
    if (Number(order.amount) !== amount) return json(res, 400, { error: 'Nominal tidak cocok' })
    if (order.status === 'FULFILLED' || order.status === 'PAID' || order.status === 'FULFILLMENT_PENDING') return json(res, 200, { received: true, duplicate: true })

    const apiKey = process.env.PAKASIR_API_KEY
    const project = process.env.PAKASIR_PROJECT_SLUG
    if (!apiKey || !project) return json(res, 503, { error: 'Pakasir belum dikonfigurasi' })
    const detailUrl = `https://pakasir.zone.id/api/transactiondetail?project=${encodeURIComponent(project)}&amount=${amount}&order_id=${encodeURIComponent(orderId)}&api_key=${encodeURIComponent(apiKey)}`
    const detailResponse = await fetch(detailUrl)
    const detail = await detailResponse.json()
    const transaction = detail?.transaction
    if (!detailResponse.ok || transaction?.status !== 'completed' || Number(transaction.amount) !== Number(order.amount) || transaction.order_id !== orderId) {
      return json(res, 400, { error: 'Transaksi Pakasir belum terverifikasi' })
    }

    await supabase(`orders?order_id=eq.${encodeURIComponent(orderId)}`, {
      method: 'PATCH',
      headers: { Prefer: 'return=minimal' },
      body: JSON.stringify({ status: 'FULFILLMENT_PENDING', fulfillment_status: 'PENDING', payment_method: transaction.payment_method || event.payment_method || null, paid_at: transaction.completed_at || new Date().toISOString() }),
    })
    await supabase('payment_events', {
      method: 'POST',
      headers: { Prefer: 'resolution=ignore-duplicates,return=minimal' },
      body: JSON.stringify({ order_id: orderId, provider: 'pakasir', provider_event_id: `${orderId}:${transaction.completed_at || event.completed_at || 'completed'}`, payload: event }),
    })
    const claimed = await supabase('rpc/claim_inventory_for_order', {
      method: 'POST',
      body: JSON.stringify({ target_order_id: orderId }),
    })
    return json(res, 200, { received: true, inventory_claimed: Boolean(claimed) })
  } catch (error) {
    console.error(error)
    return json(res, error instanceof SyntaxError ? 400 : 500, { error: error instanceof SyntaxError ? 'JSON tidak valid' : 'Webhook gagal diproses' })
  }
}
