import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'
import assert from 'node:assert/strict'
const url = process.env.URL || 'http://localhost:5217/'
const out = process.env.OUT || '.local/checks'
await mkdir(out, { recursive: true })
const b = await chromium.launch({ channel: 'chrome' })
const errors = []
try {
  const p = await b.newPage({ viewport: { width: 1440, height: 810 } })
  p.on('pageerror', (e) => errors.push(e.message))
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  for (const scene of process.argv.slice(2)) {
    const [t, w, h, move] = scene.split(',')
    await p.setViewportSize({ width: Number(w || 1440), height: Number(h || 810) })
    await p.goto(`${url}?t=${t}`)
    await p.waitForSelector('canvas[data-state]', { timeout: 10000 })
    if (move) {
      for (let i = 0; i < 4; i++) await p.keyboard.press('Arrow' + move)
      await p.waitForTimeout(720)
    }
    await p.screenshot({ path: `${out}/${scene}.jpg`, quality: 94 })
    assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), Number(w || 1440))
  }
  assert.deepEqual(errors, [])
} finally {
  await b.close()
}
