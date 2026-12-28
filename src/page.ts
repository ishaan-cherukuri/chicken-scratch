import '@fontsource/andika/latin-400.css'
import '@fontsource/andika/latin-700.css'
import './style.css'
import { drawSheet } from './sheet'

export const $ = <T extends Element = HTMLElement>(selector: string): T => {
  const el = document.querySelector<T>(selector)
  if (!el) throw new Error(`Missing ${selector}`)
  return el
}

/** Redraw when the paper changes size, not on every keyboard pop-up or scroll. */
export function onResize(el: Element, run: () => void) {
  let last = el.clientWidth
  new ResizeObserver(() => {
    if (el.clientWidth === last) return
    last = el.clientWidth
    run()
  }).observe(el)
}

drawSheet($<SVGSVGElement>('.wordmark'), 'chicken scratch', {}, { atLeast: 1 })
$('.wordmark').setAttribute('aria-label', 'Chicken Scratch')

// Vercel Web Analytics: page views only, no cookies. Notes live after the #, so cut it off before anything is sent.
if (location.hostname.endsWith('.vercel.app')) {
  type Event = { url: string }
  const w = window as unknown as { va?: (...args: unknown[]) => void; vaq?: unknown[] }
  w.va = (...args) => (w.vaq ??= []).push(args)
  w.va('beforeSend', (e: Event) => ({ ...e, url: e.url.split(/[?#]/)[0] }))
  const script = document.createElement('script')
  script.src = '/_vercel/insights/script.js'
  script.defer = true
  document.head.append(script)
}
