import { GRID, simplify, type Glyph, type Hand } from './strokes'

export const MAX_TEXT = 240
/** Discord cuts messages at 2,000 characters. Leave room for a few words around the link. */
export const MAX_LINK = 1900
const VERSION = 1

export interface Note {
  text: string
  hand: Hand
}

const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' })

/** Characters as people see them, so é and emoji each count as one letter. */
export const letters = (text: string): string[] => Array.from(segmenter.segment(text), (s) => s.segment)

/** Each character that needs drawing, in the order it first appears. */
export const needed = (text: string): string[] => [...new Set(letters(text).filter((c) => c.trim()))]

function pack({ text, hand }: Note, tolerance: number): string {
  const utf8 = new TextEncoder()
  const body = utf8.encode(text)
  const bytes = [VERSION, body.length >> 8, body.length & 255, ...body]
  for (const ch of needed(text)) {
    const glyph = Object.hasOwn(hand, ch) ? hand[ch] : undefined
    const key = utf8.encode(ch)
    if (!glyph || key.length > 255) continue
    const strokes = glyph.slice(0, 255)
    bytes.push(key.length, ...key, strokes.length)
    for (const s of strokes) {
      const points = simplify(s, tolerance).slice(0, 510)
      bytes.push(points.length / 2, ...points)
    }
  }
  return btoa(String.fromCharCode(...bytes)).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '')
}

/** Smooths strokes a little harder until the link fits in `budget` characters. */
export function encode(note: Note, budget = MAX_LINK): string {
  let packed = pack(note, 1)
  for (let t = 1.4; packed.length > budget && t < 8; t *= 1.3) packed = pack(note, t)
  return packed
}

/** Links come from strangers: anything malformed gives null, never a throw. */
export function decode(packed: string): Note | null {
  try {
    const bytes = Uint8Array.from(atob(packed.replaceAll('-', '+').replaceAll('_', '/')), (c) => c.charCodeAt(0))
    let at = 0
    const take = (n: number) => {
      if (at + n > bytes.length) throw new RangeError('link is cut short')
      at += n
      return bytes.subarray(at - n, at)
    }
    const byte = () => take(1)[0]
    const utf8 = new TextDecoder('utf-8', { fatal: true })
    if (byte() !== VERSION) return null
    const text = utf8.decode(take(byte() * 256 + byte()))
    if (!text.trim() || letters(text).length > MAX_TEXT) return null
    const hand: Hand = {}
    while (at < bytes.length) {
      const ch = utf8.decode(take(byte()))
      const glyph: Glyph = Array.from({ length: byte() }, () => {
        const points = [...take(byte() * 2)]
        if (!points.length || points.some((v) => v > GRID)) throw new RangeError('bad stroke')
        return points
      })
      if (!glyph.length) return null
      Object.defineProperty(hand, ch, { value: glyph, enumerable: true, configurable: true })
    }
    return { text, hand }
  } catch {
    return null
  }
}
