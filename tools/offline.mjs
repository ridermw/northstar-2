import { readFile, writeFile, mkdir } from 'node:fs/promises'
import assert from 'node:assert/strict'

const text = (path) => readFile(path, 'utf8')
let html = await text('dist/index.html')
const bundle = html.match(/<script type="module"[^>]*src="\.\/(.*?)"><\/script>/)
const style = html.match(/<link rel="stylesheet"[^>]*href="\.\/(.*?)"[^>]*>/)
assert.ok(bundle && style, 'Expected a single entry and stylesheet')
const images = {}
for (const name of ['oak', 'snow', 'iron', 'brass', 'spruce', 'fjord', 'windows', 'lights']) {
  const file = `art/${name}.webp`
  images[`./${file}`] = `data:image/webp;base64,${(await readFile('dist/' + file)).toString('base64')}`
}
const js = await text('dist/' + bundle[1])
const css = await text('dist/' + style[1])
const license = await text('node_modules/three/LICENSE')
html = html
  .replace(bundle[0], '')
  .replace(style[0], () => `<style>${css}</style>`)
  .replace(
    '</body>',
    () =>
      `<!-- ${license} -->\n<script>window.stationArt=${JSON.stringify(images)}</script>\n<script type="module">${js.replaceAll(/<\/script/gi, '<\\/script')}</script></body>`,
  )
await mkdir('docs', { recursive: true })
await writeFile('docs/Northstar.html', html)
