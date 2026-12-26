import * as T from 'three'
import {
  at,
  ball,
  batch,
  box,
  camera,
  cyl,
  glow,
  group,
  mesh,
  pi,
  random,
  scene,
  surface,
  unlit,
  V,
  wire,
} from './stage.ts'
import { ease, pose } from './story.ts'
import { tip } from './valley.ts'

export function post() {
  const brass = surface('brass', 0xffe6af, 0.63, 0.28, 0.001),
    iron = surface('iron', 0x998374, 0.52, 0.32, 0.001)
  const oak = surface('oak', 0xfcc9a0, 0.06, 0.4, 0.004),
    silk = surface('brass', 0xffdd98, 0.31, 0.37, 0.0004)
  const paper = surface('snow', 0x9c0d19, 0.07, 0.46, 0.0002),
    cord = surface('oak', 0xe12827),
    wax = surface('', 0xffdfaa)
  const station = group(scene),
    stand = group(station, 0.68, 0, -1.15)
  box(stand, oak, 0.2, -0.412, -0.29, 0.158, 2.15, 0.17, 0.008)
  const frost = surface('snow', 0xb6c8e1)
  for (let i = 0; i < 90; i++) {
    const x = random() * 0.91 - 0.32
    ball(stand, frost, x, -0.295, -0.35 + random() * 0.13, 0.028 + random() * 0.041).scale.y =
      0.25 + random() * 0.34
  }
  for (let j = 0; j < 22; j++) {
    const h = random() ** 2 * 0.15 + 0.03
    cyl(stand, frost, -0.37 + j * 0.04, 0.61 - h / 2, -0.473, 0.002, h, 'y', 0.012)
  }
  for (const x of [-0.25, 0.47]) {
    box(stand, oak, x, -0.93, 0.136, 0.093, 1.14, 0.098, 0.006)
    box(stand, iron, x, -0.612, 0.136, 0.102, 0.063, 0.108, 0.005)
    cyl(stand, brass, x, -0.612, 0.193, 0.013, 0.012, 'z')
  }
  box(stand, oak, 0.18, -1.22, 0.136, 0.72, 0.1, 0.09, 0.006)
  box(stand, oak, 0.2, 0.59, -0.01, 0.16, 0.074, 0.94, 0.012)
  box(stand, oak, 0.2, 0.395, -0.415, 0.104, 0.074, 0.55, 0.009).rotation.x = 0.785
  for (let i = 0; i < 6; i++) box(stand, oak, 0.14, -0.339, -0.32 + i * 0.117, 0.96, 0.086, 0.115, 0.005)
  for (const x of [-0.29, 0.54]) for (const z of [-0.3, 0.21]) cyl(stand, iron, x, -0.296, z, 0.012, 0.005)
  box(stand, oak, 0.12, -0.43, 0.236, 0.92, 0.12, 0.082, 0.005)
  for (let i = 0; i < 8; i++) box(stand, oak, 0.31 + i * 0.12 - 0.75, 0.66, -0.03, 0.118, 0.09, 0.95)
  const bulb = new T.ShaderMaterial({
    vertexShader: `varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 st;void main(){
      float flame=exp(-length((st-vec2(.41,.42))*vec2(11.,4.)));
      float edges=smoothstep(.0,.21,min(st.y,1.-st.y));
      vec3 glass=mix(vec3(.63,.29,.068),vec3(1.,.74,.31),edges);
      gl_FragColor=vec4(glass+vec3(1.,.85,1.)*flame+sin(st.x*95.)*.034,1.);
    }`,
  })
  for (const y of [0.28, 0.51]) {
    cyl(stand, iron, 0.18, y, -0.09, 0.085, 0.042)
    cyl(stand, brass, 0.18, y + 0.022, -0.09, 0.083, 0.009)
  }
  cyl(stand, bulb, 0.18, 0.397, -0.09, 0.058, 0.218)
  for (const y of [0.317, 0.47])
    mesh(stand, new T.TorusGeometry(0.078, 0.002, 8, 40), iron, 0.18, y, -0.09).rotation.x = pi / 2
  for (let i = 0; i < 8; i++)
    cyl(
      stand,
      iron,
      0.18 + 0.077 * Math.sin((pi * i) / 4),
      0.393,
      -0.09 + 0.077 * Math.cos((pi * i) / 4),
      0.003,
      0.222,
    )
  glow(stand, 0.18, 0.39, 0.008, 0.64, 0xffa63e)
  wire(
    stand,
    iron,
    0.015,
    [0.2, 0.2, -0.203],
    [0.17, 0.314, -0.171],
    [0.04, 0.346, -0.155],
    [-0.045, 0.312, -0.155],
    [-0.045, 0.265, -0.155],
  )
  const bell = group(stand, -0.045, 0.266, -0.155)
  const profile = [
    [0, 0],
    [0.03, 0],
    [0.036, -0.025],
    [0.07, -0.042],
    [0.081, -0.078],
    [0.085, -0.127],
    [0.102, -0.179],
    [0.126, -0.201],
    [0.127, -0.214],
    [0.115, -0.218],
    [0.089, -0.184],
    [0.075, -0.131],
    [0.067, -0.071],
    [0.042, -0.049],
    [0, -0.045],
  ]
  mesh(
    bell,
    new T.LatheGeometry(
      profile.map(([x, y]) => new T.Vector2(x, y)),
      64,
    ),
    brass,
  )
  for (const [y, r] of [
    [-0.201, 0.126],
    [-0.17, 0.099],
    [-0.056, 0.077],
    [-0.067, 0.08],
  ])
    mesh(bell, new T.TorusGeometry(r, 0.003, 8, 64), brass, 0, y).rotation.x = pi / 2
  const tongue = group(bell, 0, -0.048)
  cyl(tongue, iron, 0, -0.081, 0, 0.006, 0.165)
  ball(tongue, brass, 0, -0.172, 0, 0.024)
  const tassel = group(tongue, 0, -0.188)
  for (let i = 0; i < 3; i++) {
    const path = Array.from({ length: 42 }, (_, j) => [
      0.004 * Math.sin(j * 0.6 + i * 2.094),
      -j * 0.003,
      0.004 * Math.cos(j * 0.6 + i * 2.094),
    ])
    wire(tassel, cord, 0.004, ...path)
  }
  ball(tassel, cord, 0, -0.125, 0, 0.013)
  cyl(tassel, brass, 0, -0.14, 0, 0.009, 0.01)
  cyl(tassel, cord, 0, -0.161, 0, 0.018, 0.033, 'y', 0.008)
  batch(stand)
  const parcel = group(stand, -0.11, -0.296, 0.091)
  parcel.rotation.y = -0.31
  const lid = group(parcel, 0, 0.137, -0.108)
  box(parcel, paper, 0, 0.012, 0, 0.288, 0.024, 0.216, 0.004)
  for (const s of [-1, 1]) {
    box(parcel, paper, s * 0.136, 0.08, 0, 0.016, 0.122, 0.216, 0.003)
    box(parcel, paper, 0, 0.08, s * 0.1, 0.26, 0.122, 0.016, 0.003)
    box(parcel, silk, 0, 0.071, s * 0.109, 0.03, 0.142, 0.003)
    box(parcel, silk, s * 0.145, 0.071, 0, 0.003, 0.142, 0.03)
  }
  box(lid, paper, 0, 0.016, 0.108, 0.302, 0.034, 0.23, 0.006)
  for (const s of [-1, 1]) {
    box(lid, silk, s * 0.137, -0.002, 0.108, 0.002, 0.001, 0.202)
    box(lid, silk, 0, -0.002, 0.108 + s * 0.1, 0.275, 0.001, 0.002)
  }
  box(lid, silk, 0, 0.018, 0.108, 0.032, 0.035, 0.232, 0.002)
  box(lid, silk, 0, 0.019, 0.108, 0.304, 0.034, 0.031, 0.002)
  for (const s of [-1, 1]) {
    const loop = mesh(lid, new T.TorusGeometry(0.033, 0.006, 8, 32), silk, s * 0.032, 0.055, 0.108)
    loop.scale.y = 0.42
    loop.rotation.z = s * 0.38
  }
  ball(lid, silk, 0, 0.05, 0.108, 0.016)
  const tag = box(parcel, wax, 0.065, 0.091, 0.115, 0.066, 0.097, 0.003, 0.002)
  tag.rotation.z = 0.38
  const shape = new T.Shape()
  for (let i = 0; i < 16; i++) {
    const r = i % 2 ? 0.31 : i % 4 ? 0.65 : 1,
      a = (i * pi) / 8
    if (i === 0) shape.moveTo(0, r)
    else shape.lineTo(Math.sin(a) * r, Math.cos(a) * r)
  }
  shape.closePath()
  const cut = new T.ExtrudeGeometry(shape, {
    depth: 0.08,
    bevelThickness: 0.06,
    bevelSize: 0.03,
    bevelSegments: 2,
  })
  const stamp = mesh(parcel, cut, cord, 0.065, 0.09, 0.118)
  stamp.scale.setScalar(0.022)
  const star = group(scene),
    core = mesh(star, cut, unlit(0xffdf93, 3))
  glow(star, 0, 0, 0.02, 5.6, 0xffaa23, 0.95)
  const warmth = at(scene, new T.PointLight(0xff982f, 0, 4))
  const flare = at(scene, new T.SpotLight(0xffb358, 1.5, 3, 0.94, 0.65), 0.81, 0.35, -1.105)
  flare.target = at(scene, new T.Object3D(), 0.55, -0.3, -1.12)
  flare.castShadow = true
  flare.shadow.mapSize.set(1024, 1024)
  flare.shadow.camera.near = 0.035
  flare.shadow.normalBias = 0.0015
  const sparks = Array.from({ length: 68 }, () => ({
    o: glow(scene, 0, 0, 0, 0.1, 0xffca61),
    phase: random(),
    angle: random() * 2 * pi,
  }))
  const origin = parcel.localToWorld(new V(0.065, 0.09, 0.119))
  const start = new V(),
    end = new V(),
    pos = new V()
  // The star recedes exponentially, keeping its silhouette readable against the water.
  function path(u: number, lift: number) {
    start.copy(origin)
    start.y += 0.265 * lift
    start.x -= 0.324 * lift
    start.z += 0.078 * lift
    end.copy(tip).multiplyScalar(-start.z / 100)
    pos.lerpVectors(start, end, u)
    pos.x -= 0.186 * Math.sin(u * pi)
    pos.y -= 0.066 * Math.sin(u * pi)
    const depth = Math.pow(100 / -start.z, u)
    return pos.multiplyScalar(depth)
  }
  return {
    bell,
    parcel,
    update(t: number, time: number, p: ReturnType<typeof pose>) {
      bell.rotation.z = p.bell
      tongue.rotation.z = -p.bell * 0.78
      tassel.rotation.z = p.cord
      lid.rotation.x = -p.lid
      stamp.visible = t < 0.51
      star.position.copy(path(p.flight, p.lift))
      star.visible = !stamp.visible
      star.scale.setScalar(-star.position.z * (0.024 + 0.024 * p.lift - 0.033 * p.flight))
      star.quaternion.copy(camera.quaternion)
      core.rotation.z = ((p.lift + p.flight * 3) * pi) / 2
      warmth.position.copy(star.position)
      warmth.position.z += 0.045
      warmth.intensity = ease(t, 0.48, 1.3) * (1 - p.flight) * 0.42
      for (const { o, phase, angle } of sparks) {
        const k = (phase + time * 0.78) % 1
        o.position.copy(path(Math.max(0, p.flight - k * 0.2), Math.max(0, p.lift - k * 0.25)))
        const z = -o.position.z
        o.position.x += Math.sin(angle) * z * k * 0.077
        o.position.y += Math.cos(angle) * z * k * 0.073
        o.scale.setScalar(0.025 * z * (1 - k))
        o.material.opacity = ease(t, 1.25, 2) * (1 - ease(t, 6.3, 7.9))
      }
    },
  }
}
