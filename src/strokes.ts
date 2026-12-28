/** x0, y0, x1, y1, ... on a 0-200 grid. Baseline at y=140. */
export type Stroke = number[]
export type Glyph = Stroke[]
export type Hand = Record<string, Glyph>

export const GRID = 200
export const BASELINE = 140
export const XHEIGHT = 68
export const CAPS = 30

/** Ramer-Douglas-Peucker: drop points that sit within `tolerance` of the line around them. */
export function simplify(s: Stroke, tolerance: number): Stroke {
  if (s.length <= 4) return s
  const last = s.length - 2
  const dx = s[last] - s[0]
  const dy = s[last + 1] - s[1]
  const len2 = dx * dx + dy * dy
  let far = 0
  let max = -1
  for (let i = 2; i < last; i += 2) {
    const t = len2 && Math.max(0, Math.min(1, ((s[i] - s[0]) * dx + (s[i + 1] - s[1]) * dy) / len2))
    const d = Math.hypot(s[i] - s[0] - t * dx, s[i + 1] - s[1] - t * dy)
    if (d > max) [max, far] = [d, i]
  }
  if (max <= tolerance) return [s[0], s[1], s[last], s[last + 1]]
  return [...simplify(s.slice(0, far + 2), tolerance).slice(0, -2), ...simplify(s.slice(far), tolerance)]
}

/** Smooth path through every point, keeping sharp turns sharp. */
export function toPath(s: Stroke): string {
  const n = s.length / 2
  // A tap is a dot: a hair of length makes the round cap show.
  if (n === 1) return `M${s[0]} ${s[1]}h.01`
  const tangent = (i: number): [number, number] => {
    if (i === 0 || i === n - 1) return [0, 0]
    const ax = s[2 * i] - s[2 * i - 2]
    const ay = s[2 * i + 1] - s[2 * i - 1]
    const bx = s[2 * i + 2] - s[2 * i]
    const by = s[2 * i + 3] - s[2 * i + 1]
    const a = Math.hypot(ax, ay) || 1
    const b = Math.hypot(bx, by) || 1
    if ((ax * bx + ay * by) / (a * b) < 0.2) return [0, 0]
    const k = Math.min(a, b) / 3 / Math.hypot(ax / a + bx / b, ay / a + by / b)
    return [(ax / a + bx / b) * k, (ay / a + by / b) * k]
  }
  let d = `M${s[0]} ${s[1]}`
  let [tx, ty] = tangent(0)
  const r = (v: number) => Math.round(v * 10) / 10
  for (let i = 1; i < n; i++) {
    const [ux, uy] = tangent(i)
    const x = s[2 * i]
    const y = s[2 * i + 1]
    d += `C${r(s[2 * i - 2] + tx)} ${r(s[2 * i - 1] + ty)} ${r(x - ux)} ${r(y - uy)} ${x} ${y}`
    ;[tx, ty] = [ux, uy]
  }
  return d
}

export function length(s: Stroke): number {
  let sum = 0
  for (let i = 2; i < s.length; i += 2) sum += Math.hypot(s[i] - s[i - 2], s[i + 1] - s[i - 1])
  return sum
}

export function isGlyph(g: unknown): g is Glyph {
  return (
    Array.isArray(g) &&
    g.length > 0 &&
    g.every(
      (s) =>
        Array.isArray(s) &&
        s.length >= 2 &&
        s.length % 2 === 0 &&
        s.every((v) => Number.isInteger(v) && v >= 0 && v <= GRID),
    )
  )
}
