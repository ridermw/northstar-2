import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
const url = process.env.URL || 'http://localhost:5218/'
const dir = process.env.OUT || '.local/play'
await mkdir(dir, { recursive: true })
const browser = await chromium.launch({ channel: 'chrome' })
const errors = []
try {
  const p = await browser.newPage({ viewport: { width: 1440, height: 810 } })
  p.on('pageerror', (e) => errors.push(e.message))
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  await p.goto(url)
  const state = async (name) => p.waitForSelector(`canvas[data-state="${name}"]`, { timeout: 45000 })
  await state('waiting')
  await p.keyboard.press('Tab')
  await p.keyboard.press('Enter')
  assert.equal(await p.getAttribute('#sound', 'aria-pressed'), 'true')
  await p.keyboard.press('p')
  await p.keyboard.press('ArrowLeft')
  await p.waitForTimeout(800)
  const image = async (name) => p.screenshot({ path: `${dir}/${name}.jpg`, quality: 92 })
  await image('lean')
  await p.keyboard.press('Escape')
  await p.waitForTimeout(850)
  await image('waiting')
  await p.click('#action')
  await state('moving')
  await p.evaluate(() => {
    window.stamps = []
    requestAnimationFrame(function tick(t) {
      window.stamps.push(t)
      if (document.querySelector('canvas').dataset.state === 'moving') requestAnimationFrame(tick)
    })
  })
  await state('complete')
  await image('home')
  console.log(
    await p.evaluate(() => {
      const a = window.stamps,
        d = a
          .slice(1)
          .map((v, i) => v - a[i])
          .sort((a, b) => a - b)
      const gl = document.querySelector('canvas').getContext('webgl2')
      return {
        renderer: gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL),
        frames: a.length,
        seconds: (a.at(-1) - a[0]) / 1000,
        fps: (1000 * d.length) / (a.at(-1) - a[0]),
        p95: d[Math.floor(0.95 * d.length)],
      }
    }),
  )
  await p.click('#action')
  await state('waiting')
  await p.keyboard.press('m')
  await p.mouse.click(1125, 254)
  await state('moving')
  const phone = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: 'reduce',
  })
  await phone.goto(url)
  await phone.waitForSelector('canvas[data-state=waiting]')
  assert.equal(await phone.getAttribute('#pause', 'aria-label'), 'Resume')
  await phone.tap('#action')
  await phone.waitForSelector('canvas[data-state=moving]')
  await phone.tap('#pause')
  assert.equal(await phone.getAttribute('#pause', 'aria-label'), 'Resume')
  await phone.close()
  assert.deepEqual(errors, [])
  console.log('PASS')
} finally {
  await browser.close()
}
