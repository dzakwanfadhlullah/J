import express from 'express'
import fs from 'node:fs/promises'
import path from 'node:path'
import { contextFor } from './browser.js'

const app = express()
app.use(express.json({ limit: '100kb' }))

function authorized(req) {
  const expected = process.env.PLAYWRIGHT_WORKER_TOKEN
  return expected && req.headers.authorization === `Bearer ${expected}`
}

app.get('/health', (_req, res) => res.json({ ok: true, submit_enabled: process.env.ALLOW_X_SUBMIT === 'true' }))

app.post('/reply', async (req, res) => {
  if (!authorized(req)) return res.status(401).json({ success: false, error_code: 'UNAUTHORIZED' })
  const { job_id, account_profile = 'main', post_url, reply_text, submit = false } = req.body || {}
  if (!job_id || !/^https:\/\/(x\.com|twitter\.com)\//i.test(post_url || '') || !reply_text?.trim()) return res.status(400).json({ success: false, error_code: 'INVALID_INPUT' })
  const shouldSubmit = submit && process.env.ALLOW_X_SUBMIT === 'true'
  let page
  try {
    const context = await contextFor(account_profile)
    page = await context.newPage()
    await page.goto(post_url, { waitUntil: 'domcontentloaded', timeout: 30000 })
    const composer = page.locator('[data-testid="tweetTextarea_0"], [role="textbox"][contenteditable="true"]').first()
    await composer.waitFor({ state: 'visible', timeout: 15000 })
    await composer.fill(reply_text.trim())
    await fs.mkdir('screenshots', { recursive: true })
    const screenshot = path.resolve('screenshots', `${job_id}.png`)
    await page.screenshot({ path: screenshot, fullPage: false })
    if (shouldSubmit) {
      const button = page.locator('[data-testid="tweetButtonInline"], [data-testid="tweetButton"]').first()
      await button.click({ timeout: 10000 })
      await page.waitForTimeout(2500)
    }
    return res.json({ success: true, job_id, mode: shouldSubmit ? 'submitted' : 'preview', screenshot_path: screenshot })
  } catch (error) {
    return res.status(500).json({ success: false, job_id, error_code: 'BROWSER_ERROR', error_message: error.message, retryable: true })
  } finally {
    await page?.close().catch(() => {})
  }
})

app.listen(Number(process.env.PORT || 3001), '0.0.0.0')
