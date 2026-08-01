import { json, supabase } from '../_lib.js'

export default async function handler(req, res) {
  if (req.method !== 'GET') return json(res, 405, { error: 'Method not allowed' })
  const token = typeof req.query?.token === 'string' ? req.query.token : ''
  if (!token) return json(res, 400, { error: 'Token order wajib diisi' })
  try {
    const rows = await supabase(`orders?public_token=eq.${encodeURIComponent(token)}&select=order_id,product_name,variant_name,amount,status,fulfillment_status,delivery_message,created_at,paid_at&limit=1`)
    if (!rows?.length) return json(res, 404, { error: 'Order tidak ditemukan' })
    return json(res, 200, { order: rows[0] })
  } catch (error) {
    console.error(error)
    return json(res, 500, { error: 'Status order tidak tersedia' })
  }
}
