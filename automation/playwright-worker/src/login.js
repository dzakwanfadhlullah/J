import { chromium } from 'playwright'
import fs from 'node:fs/promises'
import path from 'node:path'
import readline from 'node:readline/promises'
import { stdin as input, stdout as output } from 'node:process'

const profile = process.argv[2] || 'main'
const browser = await chromium.launch({ headless: false })
const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'id-ID' })
const page = await context.newPage()
await page.goto('https://x.com/login')
const terminal = readline.createInterface({ input, output })
await terminal.question(`Login manual untuk profile ${profile}. Setelah halaman beranda X terbuka, tekan Enter di terminal...`)
await fs.mkdir(path.resolve('profiles'), { recursive: true })
await context.storageState({ path: path.resolve('profiles', `${profile}.json`) })
terminal.close()
await browser.close()
console.log(`Session tersimpan: profiles/${profile}.json`)
