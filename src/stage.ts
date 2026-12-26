import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

export const V = T.Vector3,
  pi = Math.PI
export const scene = new T.Scene()
export const camera = new T.PerspectiveCamera(52, 1, 0.025, 180)
export const loader = new T.TextureLoader()
export const maps: Record<string, T.Texture> = {}
export async function load() {
  await Promise.all(
    ['fjord', 'iron', 'oak', 'brass', 'snow', 'spruce', 'windows', 'lights'].map(async (name) => {
      const path = `./art/${name}.webp`
      const offline = (window as Window & { stationArt?: Record<string, string> }).stationArt
      const m = await loader.loadAsync(offline?.[path] ?? path)
      m.colorSpace = T.SRGBColorSpace
      m.anisotropy = 4
      maps[name] = m
    }),
  )
}
export function surface(name: string, color = 0xffffff, metalness = 0, roughness = 0.67, bumpScale = 0.005) {
  const map = maps[name] ?? null
  return new T.MeshStandardMaterial({ color, map, metalness, roughness, bumpMap: map, bumpScale })
}
export function unlit(color: number, brightness = 1) {
  return new T.MeshBasicMaterial({ color: new T.Color(color).multiplyScalar(brightness) })
}
export function at<P extends T.Object3D>(parent: T.Object3D, item: P, x = 0, y = 0, z = 0) {
  parent.add(item)
  item.position.set(x, y, z)
  return item
}
export function group(p: T.Object3D, x = 0, y = 0, z = 0) {
  return at(p, new T.Group(), x, y, z)
}
export function mesh(p: T.Object3D, g: T.BufferGeometry, m: T.Material, x = 0, y = 0, z = 0) {
  const o = at(p, new T.Mesh(g, m), x, y, z)
  o.castShadow = o.receiveShadow = !m.transparent
  return o
}
export function box(
  p: T.Object3D,
  m: T.Material,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  r = 0,
) {
  return mesh(p, r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d), m, x, y, z)
}
export function cyl(
  p: T.Object3D,
  m: T.Material,
  x: number,
  y: number,
  z: number,
  r: number,
  h: number,
  axis = 'y',
  top = r,
  n = 32,
) {
  const o = mesh(p, new T.CylinderGeometry(top, r, h, n), m, x, y, z)
  if (axis === 'z') o.rotation.x = pi / 2
  if (axis === 'x') o.rotation.z = -pi / 2
  return o
}
export function ball(p: T.Object3D, m: T.Material, x: number, y: number, z: number, r: number) {
  return mesh(p, new T.SphereGeometry(r, 20, 12), m, x, y, z)
}
export function wire(p: T.Object3D, m: T.Material, r: number, ...pts: number[][]) {
  return mesh(
    p,
    new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((a) => new V(...a))), pts.length * 5, r, 8),
    m,
  )
}
export function batch(p: T.Group) {
  const batches = new Map<T.Material, T.BufferGeometry[]>()
  for (const o of [...p.children]) {
    if (!(o instanceof T.Mesh) || o.material.transparent) continue
    o.updateMatrix()
    const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()
    g.applyMatrix4(o.matrix)
    if (!batches.has(o.material)) batches.set(o.material, [])
    batches.get(o.material)!.push(g)
    p.remove(o)
  }
  for (const [m, gs] of batches) mesh(p, mergeGeometries(gs), m)
}
let seed = 1211
export function random() {
  seed = (seed * 16807) % 2147483647
  return seed / 2147483647
}
export function glowTexture(cloud = false) {
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const ctx = c.getContext('2d')!
  for (let i = 0; i < (cloud ? 90 : 1); i++) {
    const x = cloud ? 55 + random() * 146 : 128,
      y = cloud ? 55 + random() * 146 : 128,
      r = cloud ? 20 + random() * 35 : 128
    const g = ctx.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, cloud ? '#ffffff38' : '#fff')
    g.addColorStop(0.18, cloud ? '#ffffff27' : '#ffffff5a')
    g.addColorStop(0.55, '#ffffff0e')
    g.addColorStop(1, '#ffffff00')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 256, 256)
  }
  return new T.CanvasTexture(c)
}
const halo = glowTexture()
export function glow(
  p: T.Object3D,
  x: number,
  y: number,
  z: number,
  size: number,
  color = 0xffb04c,
  opacity = 0.8,
) {
  const s = at(
    p,
    new T.Sprite(
      new T.SpriteMaterial({
        map: halo,
        color,
        opacity,
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
      }),
    ),
    x,
    y,
    z,
  )
  s.scale.setScalar(size)
  return s
}
