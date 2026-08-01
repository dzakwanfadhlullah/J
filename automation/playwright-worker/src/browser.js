import { chromium } from 'playwright'
import fs from 'node:fs'
import path from 'node:path'

const contexts = new Map()

export async function contextFor(profile = 'main') {
  if (contexts.has(profile)) return contexts.get(profile)
  const browser = await chromium.launch({ headless: process.env.PLAYWRIGHT_HEADLESS === 'true' })
  const statePath = path.resolve('profiles', `${profile}.json`)
  const context = await browser.newContext({
    storageState: fs.existsSync(statePath) ? statePath : undefined,
    viewport: { width: 1280, height: 900 },
    locale: 'id-ID',
  })
  contexts.set(profile, context)
  return context
}
