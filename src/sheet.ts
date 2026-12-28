import chicken from './chicken.json'
import { layout, LINE, type Placed } from './layout'
import { BASELINE, length, toPath, type Glyph, type Hand } from './strokes'

const NS = 'http://www.w3.org/2000/svg'
const house = chicken as Hand
const PEN = 9

export const own = (hand: Hand, ch: string): Glyph | undefined => (Object.hasOwn(hand, ch) ? hand[ch] : undefined)

export function svg(tag: string, attrs: Record<string, string | number> = {}): SVGElement {
  const el = document.createElementNS(NS, tag)
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v))
  return el
}

export function glyphSvg(glyph: Glyph): SVGElement {
  const root = svg('svg', { viewBox: '-5 5 210 200', class: 'ink', 'aria-hidden': 'true' })
  for (const s of glyph) root.append(svg('path', { d: toPath(s) }))
  return root
}

interface Options {
  /** Which characters should write themselves. Leave out for none. */
  write?: (ch: string) => boolean
  atLeast?: number
}

/** Draws the note into `el` and returns how long the writing takes, in ms. */
export function drawSheet(el: SVGSVGElement, text: string, hand: Hand, { write, atLeast }: Options = {}): number {
  const box = el.getBoundingClientRect()
  const page = layout(text, (ch) => own(hand, ch) ?? own(house, ch), box.width / box.height || 1.5, atLeast)
  el.setAttribute('viewBox', `0 0 ${page.width} ${page.height}`)
  el.setAttribute('aria-label', `Handwritten note: ${text}`)
  el.replaceChildren()

  // Run the lines past the edges of the drawing so they reach the edges of the paper.
  for (let y = BASELINE + 6; y < page.height + LINE; y += LINE)
    el.append(svg('line', { x1: -page.width, x2: page.width * 2, y1: y, y2: y, class: 'rule' }))

  const moving = write ? page.items.filter((i) => write(i.ch)) : []
  const ink = moving.reduce((sum, i) => sum + (i.glyph ?? []).reduce((n, s) => n + length(s) + 40, 0), 0)
  const speed = Math.max(1.1, ink / 7000)
  let clock = 0

  for (const item of page.items) {
    const g = svg('g', { transform: place(item), class: own(hand, item.ch) ? 'ink mine' : 'ink' })
    if (item.glyph) {
      for (const s of item.glyph) {
        const path = svg('path', { d: toPath(s), pathLength: 1 })
        if (write?.(item.ch)) {
          const time = Math.max(40, length(s) / speed)
          path.classList.add('write')
          path.style.animationDuration = `${time}ms`
          path.style.animationDelay = `${clock}ms`
          clock += time + 40 / speed
        }
        g.append(path)
      }
    } else {
      const label = svg('text', { x: 0, y: BASELINE, 'font-size': 76 })
      label.textContent = item.ch
      g.append(label)
    }
    el.append(g)
  }
  return clock
}

const place = ({ x, y, tilt }: Placed) => `translate(${x} ${y}) rotate(${tilt} 100 ${BASELINE})`

/** The note as a PNG, for places where a picture beats a link. */
export async function picture(text: string, hand: Hand): Promise<Blob> {
  const width = 1200
  const margin = 80
  const find = (ch: string) => own(hand, ch) ?? own(house, ch)
  const page = layout(text, find, 1.3)
  const scale = (width - margin * 2) / page.width
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = Math.round(page.height * scale) + margin * 2
  const c = canvas.getContext('2d')!
  c.fillStyle = '#fff'
  c.fillRect(0, 0, canvas.width, canvas.height)
  c.strokeStyle = '#9CC3E6'
  c.lineWidth = 2
  for (let y = margin + (BASELINE + 6) * scale; y < canvas.height - margin / 2; y += LINE * scale) {
    c.beginPath()
    c.moveTo(0, y)
    c.lineTo(width, y)
    c.stroke()
  }
  c.strokeStyle = c.fillStyle = '#1C2050'
  c.lineCap = c.lineJoin = 'round'
  for (const { ch, glyph, x, y, tilt } of page.items) {
    c.save()
    c.translate(margin, margin)
    c.scale(scale, scale)
    c.translate(x + 100, y + BASELINE)
    c.rotate((tilt * Math.PI) / 180)
    c.translate(-100, -BASELINE)
    c.lineWidth = PEN
    if (glyph) for (const s of glyph) c.stroke(new Path2D(toPath(s)))
    else {
      c.font = '76px Andika, sans-serif'
      c.fillText(ch, 0, BASELINE)
    }
    c.restore()
  }
  c.font = '22px Andika, sans-serif'
  c.textAlign = 'right'
  c.fillText(location.host, width - 28, canvas.height - 24)
  return new Promise((done, fail) => canvas.toBlob((b) => (b ? done(b) : fail(new Error('No picture')))))
}
