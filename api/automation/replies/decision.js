import { automationAuthorized, json, readJson, supabase } from '../../_lib.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') return json(res, 405, { error: 'Method not allowed' })
  if (!automationAuthorized(req)) return json(res, 401, { error: 'Unauthorized' })
  try {
    const body = await readJson(req)
    const decision = body.decision === 'approve' ? 'approved' : body.decision === 'reject' ? 'rejected' : null
    if (!body.job_id || !decision) return json(res, 400, { error: 'job_id dan decision approve/reject wajib diisi' })
    const rows = await supabase(`x_reply_jobs?id=eq.${encodeURIComponent(body.job_id)}&select=id,status&limit=1`)
    if (!rows?.length) return json(res, 404, { error: 'Job tidak ditemukan' })
    if (!['manual_review', 'preview', 'retry'].includes(rows[0].status)) return json(res, 409, { error: `Job berstatus ${rows[0].status}` })
    await supabase(`x_reply_jobs?id=eq.${encodeURIComponent(body.job_id)}`, { method: 'PATCH', headers: { Prefer: 'return=minimal' }, body: JSON.stringify({ status: decision, updated_at: new Date().toISOString() }) })
    return json(res, 200, { ok: true, job_id: body.job_id, status: decision })
  } catch (error) {
    console.error(error)
    return json(res, error instanceof SyntaxError ? 400 : 500, { error: error instanceof SyntaxError ? 'JSON tidak valid' : 'Keputusan gagal disimpan' })
  }
}
