export const clamp = (x: number, low = 0, high = 1) => Math.max(low, Math.min(high, x))
export function ease(x: number, a: number, b: number) {
  const t = clamp((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}
export function pose(t: number) {
  const ring = Math.max(0, t)
  const depart = Math.max(0, t - 7.6)
  return {
    bell: 0.54 * Math.sin(ring * 10) * Math.exp(-ring * 1.4),
    cord: 0.34 * Math.sin(ring * 12) * Math.exp(-ring * 1.2),
    lid:
      ease(t, 0.45, 1.45) * 1.84 +
      0.08 * Math.sin(12 * (t - 1.45)) * ease(t, 1.45, 1.6) * (1 - ease(t, 1.6, 2)),
    lift: ease(t, 1, 2.65),
    flight: ease(t, 2.65, 6.25),
    lit: ease(t, 6.15, 7.45),
    distance: depart < 5 ? 0.62 * depart * depart : 15.5 + (depart - 5) * 6.2,
    done: t >= 17,
  }
}
