import * as T from 'three'
import {
  at,
  ball,
  batch,
  box,
  cyl,
  glow,
  glowTexture,
  group,
  maps,
  pi,
  random,
  scene,
  surface,
  unlit,
  wire,
} from './stage.ts'

export function railway() {
  const iron = surface('iron', 0x9b9895, 0.47, 0.38),
    black = surface('iron', 0x575452, 0.42, 0.34)
  const brass = surface('brass', 0xffe5ab, 0.64, 0.3),
    rim = surface('iron', 0xffffff, 0.68, 0.3)
  const red = surface('oak', 0xe22726, 0.24, 0.38),
    fire = unlit(0xffde8c, 6)
  const glass = new T.MeshBasicMaterial({ map: maps.windows, color: new T.Color(1.62, 1.32, 1.17) })
  const train = group(scene, -3.45, -2.16, -6.8),
    body = group(train)
  function pane(x: number, y: number, z: number, w: number, h: number, d: number, id: number) {
    const g = box(body, glass, x, y, z, w, h, d).geometry,
      uv = g.getAttribute('uv')
    for (let i = 0; i < uv.count; i++)
      uv.setXY(
        i,
        ((id % 3) + 0.055 + 0.89 * uv.getX(i)) / 3,
        (Math.floor(id / 3) + 0.05 + 0.9 * uv.getY(i)) / 3,
      )
  }
  cyl(body, black, 0, 1.81, -2.4, 0.87, 4.7, 'z', 0.87, 64)
  for (const z of [-0.04, -0.2, -1.45, -2.8, -4.1])
    cyl(body, z === -0.2 ? iron : brass, 0, 1.81, z, 0.887, 0.06, 'z', 0.887, 64)
  cyl(body, iron, 0, 1.81, 0, 0.74, 0.12, 'z')
  cyl(body, black, 0, 1.81, 0.07, 0.61, 0.08, 'z')
  cyl(body, brass, 0, 1.81, 0.14, 0.19, 0.06, 'z')
  cyl(body, red, 0, 1.81, 0.18, 0.155, 0.03, 'z')
  for (let i = 0; i < 24; i++)
    ball(body, rim, 0.68 * Math.sin((i * pi) / 12), 1.81 + 0.68 * Math.cos((i * pi) / 12), 0.065, 0.034)
  for (const z of [-0.67, -2.1, -3.4]) {
    const h = z === -0.67 ? 1.03 : 0.55,
      m = z === -2.1 ? brass : iron
    cyl(body, m, 0, 2.53 + h / 2, z, 0.25, h, 'y', 0.32)
    cyl(body, brass, 0, 2.5 + h, z, 0.35, 0.07)
    if (h < 1) ball(body, m, 0, 2.54 + h, z, 0.32).scale.y = 0.4
    else cyl(body, black, 0, 2.63 + h, z, 0.36, 0.2, 'y', 0.42)
  }
  box(body, black, 0, 0.92, -2.9, 2.26, 0.27, 6.6, 0.04)
  box(body, red, 0, 0.76, 0.48, 2.44, 0.29, 0.2, 0.03)
  for (let i = -6; i <= 6; i++) {
    const z = 1.02 - Math.abs(i) * 0.043
    wire(body, iron, 0.05, [i * 0.172, 0.7, 0.54], [i * 0.184, 0.18, z], [i * 0.185, 0.12, z + 0.13])
  }
  for (const s of [-1, 1]) {
    cyl(body, black, s * 0.84, 0.83, 0.7, 0.16, 0.35, 'z')
    cyl(body, rim, s * 0.84, 0.83, 0.89, 0.22, 0.06, 'z')
    wire(
      body,
      brass,
      0.032,
      [s * 0.95, 1.08, 0.15],
      [s * 0.95, 2.08, -0.12],
      [s * 0.95, 2.1, -1],
      [s * 0.95, 2.1, -4.7],
    )
    cyl(body, brass, s * 1.1, 1.08, -2.49, 0.04, 5.47, 'z')
    for (let i = 0; i < 7; i++) cyl(body, iron, s * 0.92, 1.57, -0.24 - i * 0.68, 0.022, 1.04)
    box(body, red, s * 1.08, 1.65, -5.32, 0.12, 1.24, 1.57)
    pane(s * 1.08, 2.73, -5.32, 0.1, 0.91, 1.34, 3)
    for (const z of [-4.62, -5.32, -6.02]) box(body, iron, s * 1.08, 2.75, z, 0.15, 1.12, 0.078)
    pane(s * 0.64, 2.73, -4.56, 0.66, 0.89, 0.12, 4 + s)
    box(body, brass, s * 0.64, 2.28, -4.48, 0.76, 0.045, 0.1)
    box(body, iron, s * 1.07, 2.25, -4.57, 0.17, 2.35, 0.16)
  }
  box(body, black, 0, 3.37, -5.32, 2.62, 0.22, 2.24, 0.1)
  for (const [r, z, m] of [
    [0.34, 0.02, black],
    [0.29, 0.25, brass],
    [0.247, 0.29, fire],
  ] as const)
    cyl(body, m, 0, 2.81, z, r, z === 0.02 ? 0.42 : 0.055, 'z')
  glow(train, 0, 2.81, 0.39, 3.4, 0xffb548, 1)
  glow(train, 0, 2.81, 0.43, 1.3, 0xffdc89, 1)
  const beam = at(train, new T.SpotLight(0xffbb66, 130, 16, 0.52, 0.8), 0, 2.81, 0.51)
  beam.target = at(train, new T.Object3D(), 0, 0, 6)
  box(body, black, 0, 1.32, -7.98, 2.18, 1.73, 3.4, 0.08)
  for (let i = 0; i < 45; i++)
    ball(body, iron, (random() - 0.5) * 1.8, 2.22, -6.55 - random() * 2.76, 0.23 * random() + 0.065)
  for (let i = 0; i < 3; i++) {
    const z = -14.2 - i * 8.7
    box(body, red, 0, 1.83, z, 2.42, 2.56, 8.19, 0.09)
    box(body, black, 0, 3.18, z, 2.68, 0.33, 8.53, 0.15)
    for (const s of [-1, 1]) {
      for (const y of [1.48, 2.83]) box(body, brass, s * 1.22, y, z, 0.034, 0.044, 8.14)
      for (let j = -4; j <= 4; j++) {
        const a = z + j * 0.84
        box(body, iron, s * 1.216, 2.2, a, 0.04, 1.02, 0.72)
        pane(s * 1.24, 2.2, a, 0.03, 0.91, 0.62, (j + 4 + i * 4) % 9)
        box(body, black, s * 1.27, 2.49, a, 0.05, 0.04, 0.65)
        box(body, brass, s * 1.25, 1.74, a, 0.07, 0.046, 0.73)
      }
    }
  }
  const wheels: T.Group[] = [],
    rods: T.Group[] = []
  for (const s of [-1, 1]) {
    const rod = group(train, s * 1.045, 0.73, -2.7)
    rods.push(rod)
    box(rod, rim, 0, 0, 0, 0.095, 0.12, 3.2, 0.025)
    for (let i = -1; i <= 1; i++) cyl(rod, brass, 0, 0, i * 1.5, 0.11, 0.16, 'x')
  }
  for (const z of [-0.36, -1.2, -2.7, -4.2, -5.55, -7, -9, -11.4, -16.9, -20.1, -25.6, -28.8, -34.3]) {
    const big = z <= -1 && z >= -4.3,
      r = big ? 0.73 : 0.385
    const pair = group(train, 0, r, z)
    wheels.push(pair)
    for (const s of [-1, 1]) {
      cyl(pair, iron, s * 0.79, 0, 0, r, 0.18, 'x')
      cyl(pair, big ? red : black, s * 0.89, 0, 0, r * 0.93, 0.05, 'x')
      cyl(pair, black, s * 0.92, 0, 0, r * 0.82, 0.04, 'x')
      cyl(pair, brass, s * 0.956, 0, 0, r * 0.2, 0.11, 'x')
      if (big)
        for (let i = 0; i < 9; i++)
          box(pair, red, s * 0.95, 0, 0, 0.045, 0.054, 1.26).rotation.x = (i * pi) / 9
    }
    batch(pair)
  }
  batch(body)
  const carriageLights = [-14, -22.7, -31.4].map((z) =>
    at(train, new T.PointLight(0xff993f, 3.5, 5), 1.38, 2.17, z),
  )
  const steam = glowTexture(true)
  const puffs = Array.from({ length: 42 }, (_, i) => {
    const o = new T.Sprite(
      new T.SpriteMaterial({ map: steam, depthWrite: false, color: i % 3 ? 0x889cba : 0xffe3c3 }),
    )
    scene.add(o)
    return o
  })
  return (time: number, distance: number) => {
    train.position.z = -6.8 + distance
    carriageLights.forEach((light, i) => (light.intensity = 4 + 1.4 * Math.sin(distance * 7.48 + i)))
    for (const w of wheels) w.rotation.x = distance / w.position.y
    rods.forEach((o, i) => {
      const a = distance / 0.73 + (i * pi) / 2
      o.position.setY(0.73 + 0.37 * Math.cos(a)).setZ(-2.7 + 0.37 * Math.sin(a))
    })
    puffs.forEach((o, i) => {
      const t = (i / 42 + time * 0.27) % 1,
        s = 1.1 + t * 4.8
      o.position.set(
        -3.45 + t * Math.sin(i * 41),
        1.51 + t * 3.9,
        train.position.z - 0.67 - t * (6 + Math.min(distance, 18)),
      )
      o.scale.setScalar(s * (0.69 + 0.25 * Math.sin(i * 81)))
      o.material.opacity = 0.41 * Math.sin(pi * t) ** 0.65
      o.material.rotation = i + time * 0.15
    })
  }
}
