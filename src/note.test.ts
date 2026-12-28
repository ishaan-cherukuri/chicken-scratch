import { describe, expect, it } from 'vitest'
import chicken from './chicken.json'
import { layout } from './layout'
import { decode, encode, letters, MAX_LINK, MAX_TEXT, needed } from './note'
import { isGlyph, simplify, toPath, type Hand } from './strokes'

const house = chicken as Hand
const wavy = Array.from({ length: 200 }, (_, i) => [i, Math.round(100 + 60 * Math.sin(i / 5))]).flat()

describe('links', () => {
  it('brings back the words and the letters', () => {
    const note = { text: 'hi é 🐔\nyo', hand: { h: [[1, 2, 100, 200]], é: [[5, 5], [0, 0, 60, 9]], '🐔': [[9, 9]] } }
    expect(decode(encode(note))).toEqual(note)
  })
  it('only carries letters the note uses', () => {
    expect(decode(encode({ text: 'a', hand: { a: [[1, 1]], b: [[2, 2]] } }))?.hand).toEqual({ a: [[1, 1]] })
  })
  it('survives letter names that collide with object internals', () => {
    expect(decode(encode({ text: 'constructor', hand: {} }))?.hand).toEqual({})
  })
  it('fits a Discord message even with 40 messy letters', () => {
    const text = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMN'
    const hand = Object.fromEntries(letters(text).map((c) => [c, [wavy.slice(0, 160)]]))
    expect(encode({ text, hand }).length).toBeLessThanOrEqual(MAX_LINK)
  })
  it('returns null for every way a link can be cut or mangled', () => {
    const whole = encode({ text: 'hey', hand: { h: [[1, 2, 3, 4]], e: [[5, 6]] } })
    for (const bad of ['', '!!!', 'AAAA', 'é', whole.slice(0, 5), whole.slice(0, -2)]) expect(decode(bad)).toBeNull()
    expect(decode(encode({ text: 'a'.repeat(MAX_TEXT + 1), hand: {} }))).toBeNull()
    expect(decode(encode({ text: 'a', hand: { a: [[201, 1]] } }))).toBeNull()
  })
})

describe('letters', () => {
  it('asks for each character once, in order, ignoring spaces', () => {
    expect(needed('hello  you\n👩‍🚀é')).toEqual(['h', 'e', 'l', 'o', 'y', 'u', '👩‍🚀', 'é'])
  })
  it('has a chicken version of everything on a keyboard', () => {
    for (let c = 33; c < 127; c++) expect(isGlyph(house[String.fromCharCode(c)]), String.fromCharCode(c)).toBe(true)
  })
})

describe('strokes', () => {
  it('drops points on a straight line and keeps corners', () => {
    expect(simplify([0, 0, 5, 0, 10, 0, 10, 5, 10, 10], 1)).toEqual([0, 0, 10, 0, 10, 10])
  })
  it('never writes NaN, even for repeated points', () => {
    expect(toPath([5, 5])).toBe('M5 5h.01')
    expect(toPath([5, 5, 5, 5, 5, 5, 9, 9, 5, 5])).not.toContain('NaN')
  })
})

describe('layout', () => {
  const find = (c: string) => house[c]
  it('keeps every letter on the sheet', () => {
    for (const text of ['hi', 'happy new year, nerd', 'w'.repeat(MAX_TEXT), 'a\n'.repeat(60) + 'b', 'the quick brown fox '.repeat(12)])
      for (const aspect of [0.8, 1.5]) {
        const { items, width, height } = layout(text, find, aspect)
        expect(items.length).toBe(letters(text).filter((c) => c.trim()).length)
        for (const { glyph, x, y } of items) {
          expect(Math.max(...glyph!.flatMap((s) => s.filter((_, k) => k % 2 === 0))) + x).toBeLessThanOrEqual(width + 1)
          expect(y + 200).toBeLessThanOrEqual(height + 5)
        }
      }
  })
})
