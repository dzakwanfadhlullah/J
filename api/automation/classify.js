import { automationAuthorized, json, openAIJson, readJson, supabase } from '../_lib.js'

const schema = {
  type: 'object',
  properties: {
    label: { type: 'string', enum: ['BUY_INTENT', 'SELL_INTENT', 'OTHER', 'AMBIGUOUS'] },
    confidence: { type: 'number' },
    reason: { type: 'string' },
    product: { type: 'string' },
    buyer_signals: { type: 'array', items: { type: 'string' } },
    seller_signals: { type: 'array', items: { type: 'string' } },
    should_reply: { type: 'boolean' },
  },
  required: ['label', 'confidence', 'reason', 'product', 'buyer_signals', 'seller_signals', 'should_reply'],
  additionalProperties: false,
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return json(res, 405, { error: 'Method not allowed' })
  if (!automationAuthorized(req)) return json(res, 401, { error: 'Unauthorized' })
  try {
    const body = await readJson(req)
    if (!body.post_id || !body.post_text) return json(res, 400, { error: 'post_id dan post_text wajib diisi' })
    const examples = body.nearest_examples?.length ? body.nearest_examples.slice(0, 10) : await supabase('x_intent_examples?verified=eq.true&select=text,label,product,notes&order=created_at.desc&limit=10')
    const result = await openAIJson({
      name: 'x_purchase_intent',
      schema,
      instructions: 'Klasifikasikan arah transaksi posting X. BUY_INTENT berarti penulis ingin membeli/mencari seller. SELL_INTENT berarti penulis menawarkan. OTHER untuk diskusi/keluhan/berita. AMBIGUOUS jika konteks tidak cukup. Jangan menyamakan kemiripan keyword dengan niat membeli. should_reply hanya true untuk BUY_INTENT yang jelas dan relevan dengan produk JStar.',
      input: `Contoh tervalidasi:\n${JSON.stringify(examples)}\n\nPosting baru:\n${body.post_text}`,
    })
    await supabase('x_intent_predictions', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify({ post_id: String(body.post_id), predicted_label: result.label, confidence: result.confidence, reason: result.reason, ai_output: result }) })
    return json(res, 200, { ...result, post_id: String(body.post_id), post_text: body.post_text, post_url: body.post_url || null })
  } catch (error) {
    console.error(error)
    return json(res, error instanceof SyntaxError ? 400 : 500, { error: error instanceof SyntaxError ? 'JSON tidak valid' : 'Klasifikasi gagal' })
  }
}
