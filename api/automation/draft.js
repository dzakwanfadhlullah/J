import { automationAuthorized, json, openAIJson, readJson } from '../_lib.js'

const schema = {
  type: 'object',
  properties: {
    reply_text: { type: 'string' },
    product: { type: 'string' },
    character_count: { type: 'integer' },
  },
  required: ['reply_text', 'product', 'character_count'],
  additionalProperties: false,
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return json(res, 405, { error: 'Method not allowed' })
  if (!automationAuthorized(req)) return json(res, 401, { error: 'Unauthorized' })
  try {
    const body = await readJson(req)
    if (!body.post_id || !body.post_text) return json(res, 400, { error: 'post_id dan post_text wajib diisi' })
    const result = await openAIJson({
      name: 'x_reply_draft',
      schema,
      instructions: 'Tulis satu balasan X Bahasa Indonesia maksimal 180 karakter. Jawab konteks secara natural dan singkat, lalu beri tahu bahwa kami menyediakan produk yang relevan dan sarankan cek profil @skrrtpapa. Jangan menaruh URL, harga, hashtag, emoji berlebihan, klaim stok, atau sapaan template. Jangan agresif. Hindari kalimat yang sama antarpost.',
      input: `Posting: ${body.post_text}\nProduk terdeteksi: ${body.product || 'belum pasti'}`,
    })
    const replyText = String(result.reply_text || '').trim()
    if (!replyText || replyText.length > 180 || /https?:\/\//i.test(replyText)) throw new Error('Draft melanggar aturan panjang atau URL')
    return json(res, 200, { ...result, reply_text: replyText, character_count: replyText.length, post_id: String(body.post_id), post_url: body.post_url || null })
  } catch (error) {
    console.error(error)
    return json(res, error instanceof SyntaxError ? 400 : 500, { error: error instanceof SyntaxError ? 'JSON tidak valid' : 'Draft reply gagal' })
  }
}
