import * as T from 'three'
import { at, scene, maps, random, glow, V, mesh, box, group, batch, surface } from './stage.ts'

export const tip = new V(12.45, 14.8, -100)
export function valley() {
  const clock = { value: 0 },
    light = { value: 0 }
  const sky = new T.ShaderMaterial({
    uniforms: { picture: { value: maps.fjord }, lights: { value: maps.lights }, clock, light },
    vertexShader: `varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `uniform sampler2D picture,lights;uniform float clock,light;varying vec2 st;
      void main(){
        vec2 p=st;
        p.x=min(p.x,.85)+.149*(1.-exp(-max(0.,p.x-.85)/.149));
        float beyond=max(0.,p.y-.97);
        p.y=clamp(p.y,.004,.97)+.025*(1.-exp(-beyond*29.));
        float water=1.-smoothstep(.355,.435,p.y);
        float wave=sin(p.y*490.+clock*2.+sin(p.x*59.))+sin(p.y*1210.-clock*2.9+p.x*40.);
        p.x+=water*wave*.00094;
        p.y+=water*.00075*sin(p.x*80.+p.y*570.+clock*1.7);
        p.x+=smoothstep(.83,.97,p.y)*.009*sin(p.x*16.+clock*.17);
        vec3 col=mix(texture2D(picture,p).rgb,vec3(.001,.004,.016),smoothstep(0.,.13,beyond));
        vec2 d=(p-vec2(.696,.627))*vec2(1.78,1.);
        vec2 treeUV=(p*vec2(3084.,1734.)-vec2(2040.,874.))/vec2(210.,280.);
        vec3 bulbs=texture2D(lights,treeUV).rgb;
        vec2 mask=smoothstep(vec2(.0),vec2(.05),min(treeUV,1.-treeUV));
        float cascade=smoothstep(.0,.3,1.3*light-(1.-treeUV.y));
        col+=mask.x*mask.y*cascade*max(bulbs-col,vec3(0.))*smoothstep(.08,.32,bulbs.r-bulbs.b);
        float reflection=water*(1.-smoothstep(.003,.024,abs(p.x-.696)));
        float warm=smoothstep(.0,.09,col.r-col.b*.45);
        col=mix(col,vec3(.006,.014,.027)+col*.007,reflection*warm*(1.-light));
        col+=light*vec3(.22,.083,.01)*exp(-abs(p.x-.696)*95.)*(1.-smoothstep(.29,.48,p.y))*(.76+wave*.38);
        col+=light*vec3(.55,.23,.042)*(exp(-length(d)*35.)+reflection*(.3+.12*wave));
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`,
  })
  const backdrop = mesh(scene, new T.PlaneGeometry(206, 116), sky, -28, 0, -100)
  backdrop.castShadow = false
  backdrop.scale.set(4, 4, 1)
  const uv = backdrop.geometry.getAttribute('uv')
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 4 - 1.5, uv.getY(i) * 4 - 1.5)
  const forest = new T.MeshBasicMaterial({
    map: maps.spruce,
    alphaTest: 0.48,
    color: 0x97add4,
    side: T.DoubleSide,
  })
  for (let i = 0; i < 110; i++) {
    const z = 4 + random() * 60,
      h = 4 + random() * 12
    const left = i < 70
    const x = left ? -6.5 - random() * 6 : -2 + random() * 8
    const y = left ? random() * 6 - z * 0.1 : -2.2 - random() * 4 - z * 0.19
    const o = mesh(scene, new T.PlaneGeometry(h, h), forest, x, y - h / 2, -z)
    o.rotation.y = left ? 0.45 : -0.32
    o.castShadow = false
    o.scale.x = 0.7 + random() * 0.55
  }
  const banks = group(scene),
    snow = surface('snow', 0xbad1f4),
    wood = surface('oak', 0x92705c, 0.12, 0.55, 0.032),
    iron = surface('iron', 0xb0a298, 0.3)
  for (let i = 0; i < 120; i++) {
    const z = 3 - i * 0.48
    box(banks, wood, -3.45, -2.36, z, 2.6, 0.18, 0.28)
    for (const x of [-4.18, -2.72]) box(banks, iron, x, -2.23, z, 0.105, 0.14, 0.485)
    if (i % 6 === 0) box(banks, snow, -3.45, -2.61, z, 3.47, 0.55, 3.1, 0.15)
    if (i % 12 === 0) {
      box(banks, iron, -3.45, -8, z, 3.3, 11, 1.4)
      box(banks, iron, -3.45, -3.02, z, 3.35, 1, 5.95)
    }
  }
  for (let i = 0; i < 35; i++) {
    const z = 1 - i * 0.235,
      x = -1.04 + 0.035 * random()
    const plank = box(banks, wood, x + 0.78, -1.55 + random() * 0.012, z, 3.75, 0.22, 0.226, 0.004)
    const attr = plank.geometry.getAttribute('uv'),
      offset = random() * 0.79
    for (let j = 0; j < attr.count; j++) attr.setY(j, offset + attr.getY(j) * 0.16)
    for (const edge of [-2.11, 1.59])
      for (let j = 0; j < 4; j++) {
        const drift = mesh(
          banks,
          new T.SphereGeometry(0.19, 10, 6),
          snow,
          edge + random() * 0.26 - 0.13,
          -1.45,
          z + random() * 0.22,
        )
        drift.scale.set(0.51 + random(), 0.22 + random() * 0.42, 1.2)
      }
    if (i % 6 === 0) box(banks, wood, 1.55, -1.09, z, 0.14, 0.93, 0.14, 0.013)
    if (i % 6 === 0) box(banks, snow, 1.55, -0.617, z, 0.16, 0.06, 0.16, 0.025)
  }
  box(banks, wood, 1.55, -0.826, -2.94, 0.08, 0.095, 8.55, 0.012)
  box(banks, wood, -0.26, -0.826, -7.02, 3.68, 0.095, 0.08, 0.012)
  for (let j = 0; j < 5; j++) box(banks, wood, -2.02 + j * 0.88, -1.12, -7.02, 0.09, 0.79, 0.09, 0.01)
  for (let i = 0; i < 800; i++) {
    const x = random() * 3.71 - 2.13
    if (random() < Math.abs(x + 0.35) ** 2 * 0.35)
      box(banks, snow, x, -1.427, 1 - random() * 8, 0.01 + random() * 0.04, 0.004, 0.006 + random() * 0.018)
  }
  for (let i = 0; i < 26; i++) {
    const z = -43 - random() * 6,
      h = 10 + random() * 8
    mesh(scene, new T.PlaneGeometry(h, h), forest, -8 + random() * 8, -5 + random() * 3, z - 10).castShadow =
      false
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < 8; i++) {
      const h = 8 + random() * 7
      mesh(
        scene,
        new T.PlaneGeometry(h, h),
        forest,
        -3.45 + side * (2.8 + random()),
        -4 + random() * 2,
        -36 - i * 2,
      ).castShadow = false
    }
  }
  box(banks, iron, -3.45, -0.38, -48, 5.2, 5, 0.6)
  box(banks, snow, -3.45, 2.11, -48, 5.5, 0.38, 0.95, 0.13)
  const tunnel = new T.MeshBasicMaterial({ color: 0x060d19 })
  box(banks, tunnel, -3.45, -0.86, -47.67, 3.36, 3.5, 0.06)
  mesh(banks, new T.CircleGeometry(1.68, 36), tunnel, -3.45, 0.38, -47.62)
  batch(banks)
  const sparkle = glow(scene, tip.x, tip.y, -99, 14, 0xffad37, 0)
  const flakes = new Float32Array(3000 * 3)
  for (let i = 0; i < flakes.length; i++) flakes[i] = random()
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.BufferAttribute(flakes, 3))
  const dust = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { clock },
    vertexShader: `uniform float clock;varying float a;void main(){
      vec3 p=position*vec3(28.,18.,-26.)-vec3(14.,9.,1.8);p.y=mod(p.y-clock*(.42+position.x*.36),18.)-9.;p.x+=sin(clock*.67+p.z)*.48;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);gl_PointSize=clamp(9./gl_Position.w,1.,4.);a=.14+position.y*.45;}`,
    fragmentShader: `varying float a;void main(){gl_FragColor=vec4(.88,.94,1.,a*(1.-smoothstep(.1,.5,length(gl_PointCoord-.5))));}`,
  })
  at(scene, new T.Points(g, dust)).frustumCulled = false
  return (time: number, lit: number) => {
    clock.value = time
    light.value = lit
    sparkle.material.opacity = lit * (0.78 + 0.1 * Math.sin(time * 3))
  }
}
