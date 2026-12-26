import * as T from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { at, camera, load, scene } from './stage.ts'
import { post } from './post.ts'
import { railway } from './engine.ts'
import { valley } from './valley.ts'
import { clamp, pose } from './story.ts'

const canvas = document.querySelector('canvas')!
const button = (id: string) => document.getElementById(id) as HTMLButtonElement
const action = button('action'),
  pause = button('pause'),
  sound = button('sound'),
  message = button('message')
const query = new URLSearchParams(location.search)
if (query.has('silent')) document.body.classList.add('silent')
function failure() {
  message.textContent = 'The station could not load. Check your connection and WebGL settings.'
  action.hidden = false
  action.textContent = 'Retry'
  action.onclick = () => location.reload()
  pause.hidden = sound.hidden = true
}
async function run() {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true })
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFShadowMap
  await load()
  const env = new T.PMREMGenerator(renderer)
  scene.environment = env.fromScene(new RoomEnvironment(), 0.05).texture
  scene.environmentIntensity = 0.13
  env.dispose()
  scene.add(new T.HemisphereLight(0x83aeff, 0x392636, 0.84))
  at(scene, new T.DirectionalLight(0xaccfff, 1.63), -4, 6, -7)
  at(scene, new T.PointLight(0xffb76a, 7, 7), -1, 1, -5)
  const lamp = at(scene, new T.PointLight(0xffb359, 1.35, 3.6), 0.49, 0.31, -1.05)
  if (query.has('relight')) lamp.position.set(-0.1, 0.05, -0.4)
  const landscape = valley(),
    train = railway(),
    desk = post()
  if (query.has('clay')) {
    const grey = new T.MeshStandardMaterial({ color: 0x999999 })
    scene.traverse((o) => {
      if (o instanceof T.Mesh && o.material instanceof T.MeshStandardMaterial) o.material = grey
    })
  }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  let paused = reduced || query.has('t'),
    time = 0,
    t = query.has('t') ? clamp(Number(query.get('t')) || 0, -1, 22) : -1
  let pan = 0,
    tilt = 0,
    lean = 0,
    vertical = 0,
    dirty = true
  const audio = { ctx: null as AudioContext | null, last: t }
  const description = document.createElement('span')
  description.className = 'spoken'
  description.setAttribute('role', 'status')
  document.body.append(description)
  function tone(f: number, duration: number, gain: number, pan: number, finish = f) {
    const c = audio.ctx
    if (!c || sound.ariaPressed !== 'true') return
    const o = c.createOscillator(),
      v = c.createGain(),
      s = c.createStereoPanner(),
      n = c.currentTime
    o.frequency.value = f
    o.frequency.exponentialRampToValueAtTime(finish, n + duration)
    s.pan.value = pan
    v.gain.setValueAtTime(0.0001, n)
    v.gain.exponentialRampToValueAtTime(gain, n + 0.015)
    v.gain.exponentialRampToValueAtTime(0.0001, n + duration)
    o.connect(v).connect(s).connect(c.destination)
    o.start()
    o.stop(n + duration)
  }
  function play() {
    const score = [
      [0, 587],
      [0.25, 881],
      [1.25, 1174],
      [2.65, 740],
      [3.1, 880],
      [3.55, 988],
      [4.3, 1174],
      [5, 1480],
      [6.2, 1760],
      [6.54, 1174],
      [6.9, 1480],
      [7.55, 294],
      [7.63, 370],
      [8.3, 440],
    ]
    score.forEach(([a, f], i) => {
      if (audio.last < a && t >= a) {
        tone(f, i < 2 ? 3 : 2, 0.105, i > 10 ? -0.7 : 0.4)
        tone(f * 2.013, 1.4, 0.025, 0.28)
      }
    })
    if (
      t > 8 &&
      t < 16 &&
      Math.floor((t - 8) ** 1.5 * 2.5) !== Math.floor(Math.max(0, audio.last - 8) ** 1.5 * 2.5)
    )
      tone(115, 0.19, 0.11, -0.87, 39)
    audio.last = t
  }
  function sync() {
    pause.ariaLabel = paused ? 'Resume' : 'Pause'
    pause.classList.toggle('paused', paused)
    action.hidden = t >= 0 && t < 17
    action.textContent = t < 0 ? 'Ring the bell' : 'Play again'
    message.textContent = t < 0 ? 'Drag to look around.' : ''
    description.textContent =
      t < 0
        ? 'A train waits beside a sealed parcel.'
        : t >= 17
          ? 'The tree is lit across the fjord. The train has left.'
          : 'The bell rings. A star lifts from the parcel.'
    dirty = true
  }
  function resize() {
    camera.aspect = canvas.clientWidth / canvas.clientHeight
    camera.fov =
      (2 * Math.atan(Math.max(0.56 / camera.aspect, 0.87 / Math.max(camera.aspect, 1.78), 0.365)) * 180) /
      Math.PI
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75, 2200 / canvas.clientWidth))
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false)
    dirty = true
  }
  window.addEventListener('resize', resize)
  resize()
  let lost = false
  canvas.addEventListener('webglcontextlost', () => {
    lost = true
    void audio.ctx?.suspend()
    failure()
  })
  sound.onclick = () => {
    if (!audio.ctx) audio.ctx = new AudioContext()
    const on = sound.ariaPressed !== 'true'
    sound.ariaPressed = String(on)
    if (on) {
      void audio.ctx.resume()
      tone(880, 0.8, 0.06, 0.3)
    } else void audio.ctx.suspend()
  }
  pause.onclick = () => {
    paused = !paused
    sync()
    if (sound.ariaPressed === 'true') void (paused ? audio.ctx?.suspend() : audio.ctx?.resume())
  }
  action.onclick = () => {
    if (t >= 17) {
      t = -1
      audio.last = -1
      paused = reduced
    } else if (t < 0) {
      t = 0
      paused = false
      if (sound.ariaPressed === 'true') void audio.ctx?.resume()
    }
    pan = tilt = 0
    sync()
  }
  let drag: number[] | null = null
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId)
    drag = [e.clientX, e.clientY, pan, tilt]
  }
  canvas.onpointermove = (e) => {
    if (!drag) return
    pan = clamp(drag[2] + (drag[0] - e.clientX) / 250, -1, 1)
    tilt = clamp(drag[3] + (drag[1] - e.clientY) / 250, -1, 1)
    dirty = true
  }
  canvas.onpointercancel = () => (drag = null)
  canvas.onpointerup = (e) => {
    if (drag && Math.hypot(e.clientX - drag[0], e.clientY - drag[1]) < 9) {
      const ray = new T.Raycaster()
      ray.setFromCamera(
        new T.Vector2((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2),
        camera,
      )
      if (!action.hidden && ray.intersectObjects([desk.bell, desk.parcel]).length) action.click()
    }
    drag = null
  }
  window.onkeydown = (e) => {
    if (lost || e.altKey || e.metaKey || e.ctrlKey) return
    if (e.key.startsWith('Arrow')) {
      e.preventDefault()
      pan = clamp(pan + Number(e.key === 'ArrowRight') * 0.25 - Number(e.key === 'ArrowLeft') * 0.25, -1, 1)
      tilt = clamp(tilt + Number(e.key === 'ArrowDown') * 0.25 - Number(e.key === 'ArrowUp') * 0.25, -1, 1)
      dirty = true
    }
    if (e.repeat) return
    if (e.key === 'Escape') {
      pan = tilt = 0
      dirty = true
    }
    if (e.key === 'p') pause.click()
    if (e.key === 'm') sound.click()
    if (e.code === 'Space' && e.target === document.body && !action.hidden) action.click()
  }
  sync()
  let previous = performance.now()
  function frame(now: number) {
    if (lost) return
    const dt = clamp((now - previous) / 1000, 0, 0.25)
    previous = now
    if (!paused) {
      time += dt
      if (t >= 0) {
        const old = t
        t = Math.min(22, t + dt)
        if (t < 17) play()
        if (old < 6.25 && t >= 6.25)
          description.textContent = 'The star reaches the tree. Lights ripple on the water.'
        if (old < 17 && t >= 17) sync()
      }
    }
    if (!paused || dirty) {
      const a = reduced ? 1 : 1 - Math.exp(-dt * 9)
      lean += (pan - lean) * a
      vertical += (tilt - vertical) * a
      dirty = Math.abs(pan - lean) + Math.abs(tilt - vertical) > 0.001
      const narrow = clamp((1.52 - camera.aspect) / 1.04)
      camera.position.set(lean * 0.18, -vertical * 0.05, narrow * 0.98)
      camera.rotation.order = 'YXZ'
      camera.rotation.set(-0.046 - vertical * 0.065, -lean * (0.045 + narrow * 0.12) + 0.025 * narrow, 0)
      const state = pose(t)
      landscape(time, state.lit)
      train(time, state.distance)
      desk.update(t, time, state)
      renderer.render(scene, camera)
      canvas.dataset.state = t < 0 ? 'waiting' : state.done ? 'complete' : 'moving'
    }
    requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}
run().catch((e) => {
  console.error(e)
  failure()
})
