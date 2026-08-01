import crypto from 'node:crypto'

export function json(res, status, body) {
  res.status(status).setHeader('Content-Type', 'application/json').json(body)
}

export function readJson(req) {
  if (req.body && typeof req.body === 'object') return req.body
  return new Promise((resolve, reject) => {
    let raw = ''
    req.on('data', (chunk) => { raw += chunk })
    req.on('end', () => {
      try { resolve(raw ? JSON.parse(raw) : {}) } catch (error) { reject(error) }
    })
    req.on('error', reject)
  })
}

export function supabaseConfig() {
  const url = process.env.SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) throw new Error('SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required')
  return { url: url.replace(/\/$/, ''), key }
}

export async function supabase(path, options = {}) {
  const { url, key } = supabaseConfig()
  const response = await fetch(`${url}/rest/v1/${path}`, {
    ...options,
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  })
  const text = await response.text()
  let body = null
  try { body = text ? JSON.parse(text) : null } catch { body = text }
  if (!response.ok) throw new Error(`Supabase ${response.status}: ${typeof body === 'string' ? body : JSON.stringify(body)}`)
  return body
}

export function publicToken() {
  return crypto.randomBytes(24).toString('base64url')
}

export function orderId() {
  return `JSTAR-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`
}

export function appUrl() {
  return (process.env.APP_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || 'http://localhost:5173').replace(/\/$/, '')
}

export function automationAuthorized(req) {
  const expected = process.env.AUTOMATION_API_TOKEN
  return Boolean(expected && req.headers.authorization === `Bearer ${expected}`)
}

export async function openAIJson({ instructions, input, name, schema }) {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) throw new Error('OPENAI_API_KEY is required')
  const response = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || 'gpt-5.6',
      store: false,
      instructions,
      input,
      text: { format: { type: 'json_schema', name, strict: true, schema } },
    }),
  })
  const body = await response.json()
  if (!response.ok) throw new Error(body?.error?.message || `OpenAI ${response.status}`)
  const text = body.output_text || body.output?.flatMap((item) => item.content || []).find((part) => part.type === 'output_text')?.text
  if (!text) throw new Error('OpenAI returned no output text')
  return JSON.parse(text)
}
