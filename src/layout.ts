import { letters } from './note'
import type { Glyph } from './strokes'

export const LINE = 150
const SPACE = 46
const GAP = 13
const UNDRAWABLE = 80

export interface Placed {
  ch: string
  /** Missing when nobody has drawn this character. */
  glyph?: Glyph
  x: number
  /** Top of the line's 200-unit grid. */
  y: number
  tilt: number
}

export interface Layout {
  width: number
  height: number
  lines: number
  items: Placed[]
}

/** Same letter, slightly different every time, but the same note always looks the same. */
const wobble = (i: number, salt: number) => {
  const v = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453
  return (v - Math.floor(v)) * 2 - 1
}

function wrap(text: string, find: (ch: string) => Glyph | undefined, width: number) {
  const items: Placed[] = []
  let x = 0
  let line = 0
  let i = 0
  for (const token of text.split(/(\s)/)) {
    if (token === '\n') {
      line++
      x = 0
      continue
    }
    if (!token.trim()) {
      if (token) x += SPACE
      continue
    }
    const word = letters(token).map((ch) => {
      const glyph = find(ch)
      let left = 0
      let right = UNDRAWABLE
      if (glyph) {
        left = Infinity
        right = -Infinity
        for (const s of glyph)
          for (let k = 0; k < s.length; k += 2) {
            left = Math.min(left, s[k])
            right = Math.max(right, s[k])
          }
      }
      return { ch, glyph, left, advance: right - left + GAP }
    })
    if (x > 0 && x + word.reduce((sum, l) => sum + l.advance, 0) > width) {
      line++
      x = 0
    }
    for (const { ch, glyph, left, advance } of word) {
      if (x > 0 && x + advance > width) {
        line++
        x = 0
      }
      items.push({ ch, glyph, x: x - left, y: line * LINE + wobble(i, 1) * 4, tilt: wobble(i, 2) * 2.5 })
      x += advance
      i++
    }
  }
  return { items, lines: line + 1 }
}

/** Finds the biggest writing that fits a sheet of the given width / height. */
export function layout(text: string, find: (ch: string) => Glyph | undefined, aspect: number, atLeast = 2): Layout {
  for (let lines = atLeast; ; lines++) {
    const height = lines * LINE + 50
    const width = height * aspect
    const fit = wrap(text, find, width)
    if (fit.lines <= lines) return { width, height, lines, items: fit.items }
  }
}
