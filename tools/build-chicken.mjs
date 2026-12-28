// Turns EMSCasualHand.svg (https://gitlab.com/oskay/svg-fonts) into src/chicken.json.
// Usage: node tools/build-chicken.mjs path/to/EMSCasualHand.svg
import { readFileSync, writeFileSync } from 'node:fs'

const svg = readFileSync(process.argv[2], 'utf8')
const entities = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&apos;': "'" }
const fit = (n) => Math.max(0, Math.min(200, Math.round(n)))
const X = (x) => fit(20 + x * 0.125)
const Y = (y) => fit(140 - y * 0.125)
const out = {}

for (const [tag] of svg.matchAll(/<glyph [^>]*>/g)) {
  const raw = tag.match(/unicode="([^"]*)"/)?.[1] ?? ''
  const ch = entities[raw] ?? raw.replace(/&#(x?)([0-9a-f]+);/i, (_, x, n) => String.fromCodePoint(parseInt(n, x ? 16 : 10)))
  const d = tag.match(/ d="([^"]*)"/)?.[1]
  if (!d || [...ch].length !== 1) continue
  const strokes = []
  let at = [0, 0]
  for (const [, cmd, args] of d.matchAll(/([MLC])([^MLC]*)/g)) {
    const n = args.trim().split(/[\s,]+/).map(Number)
    if (cmd === 'M') strokes.push([X(n[0]), Y(n[1])])
    else if (cmd === 'L') strokes.at(-1).push(X(n[0]), Y(n[1]))
    else
      for (let i = 1; i <= 6; i++) {
        const t = i / 6, u = 1 - t
        const mix = (k) => u ** 3 * at[k] + 3 * u * u * t * n[k] + 3 * u * t * t * n[k + 2] + t ** 3 * n[k + 4]
        strokes.at(-1).push(X(mix(0)), Y(mix(1)))
      }
    at = n.slice(-2)
  }
  out[ch] = strokes
}
// Phones type curly quotes and long dashes by default.
for (const [to, from] of [['’', "'"], ['‘', "'"], ['“', '"'], ['”', '"'], ['–', '-'], ['—', '-']]) out[to] ??= out[from]
writeFileSync(new URL('../src/chicken.json', import.meta.url), JSON.stringify(out))
console.log(Object.keys(out).join(''))
