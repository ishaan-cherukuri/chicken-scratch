import { svg } from './sheet'
import { CAPS, BASELINE, GRID, simplify, toPath, XHEIGHT, type Glyph, type Stroke } from './strokes'

export interface Pad {
  show(glyph: Glyph): void
}

/** A square of practice paper that reports each finished stroke. */
export function createPad(el: SVGSVGElement, onStroke: (s: Stroke) => void): Pad {
  const ink = svg('g', { class: 'ink mine' })
  for (const [y, kind] of [[CAPS, 'rule'], [XHEIGHT, 'rule dashed'], [BASELINE, 'rule']] as const)
    el.append(svg('line', { x1: 0, x2: GRID, y1: y, y2: y, class: kind }))
  const hint = svg('text', { x: GRID / 2, y: 110, class: 'hint', 'aria-hidden': 'true' })
  hint.textContent = 'scribble here'
  el.append(hint, ink)

  let pointer: number | null = null
  let stroke: Stroke = []
  let live: SVGElement | null = null

  const add = (e: PointerEvent) => {
    const box = el.getBoundingClientRect()
    const fit = (v: number, size: number) => Math.max(0, Math.min(GRID, Math.round((v / size) * GRID)))
    const x = fit(e.clientX - box.left, box.width)
    const y = fit(e.clientY - box.top, box.height)
    if (stroke.length && Math.hypot(x - stroke.at(-2)!, y - stroke.at(-1)!) < 2) return
    stroke.push(x, y)
  }

  el.addEventListener('pointerdown', (e) => {
    if (pointer !== null || e.button !== 0) return
    e.preventDefault()
    pointer = e.pointerId
    el.setPointerCapture(pointer)
    stroke = []
    add(e)
    hint.remove()
    live = svg('path', { d: toPath(stroke) })
    ink.append(live)
  })
  el.addEventListener('pointermove', (e) => {
    if (e.pointerId !== pointer) return
    const steps = e.getCoalescedEvents?.() ?? []
    for (const step of steps.length ? steps : [e]) add(step)
    live?.setAttribute('d', toPath(stroke))
  })
  const finish = (e: PointerEvent) => {
    if (e.pointerId !== pointer) return
    pointer = null
    onStroke(simplify(stroke, 1))
  }
  el.addEventListener('pointerup', finish)
  el.addEventListener('pointercancel', finish)

  return {
    show(glyph) {
      if (glyph.length) hint.remove()
      ink.replaceChildren(...glyph.map((s) => svg('path', { d: toPath(s) })))
    },
  }
}
