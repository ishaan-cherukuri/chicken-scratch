// Makes the social preview images from the real app. Run `npm run preview` first, then:
// node tools/og.mjs http://localhost:4173
import { chromium } from '@playwright/test'

const base = process.argv[2]
const pack = (text) => Buffer.from([1, 0, text.length, ...Buffer.from(text)]).toString('base64url')
const browser = await chromium.launch()
const shot = async (path, text, viewport, css) => {
  const page = await browser.newPage({ viewport, reducedMotion: 'reduce' })
  await page.addInitScript((css) => document.addEventListener('DOMContentLoaded', () => {
    document.head.append(Object.assign(document.createElement('style'), { textContent: css }))
  }), css)
  await page.goto(`${base}/n#${pack(text)}`)
  await page.setViewportSize({ width: viewport.width + 1, height: viewport.height })
  await page.setViewportSize(viewport)
  await page.waitForTimeout(300)
  await page.screenshot({ path })
  await page.close()
}
const card = `
  .reading header, .reading footer, .reading main > :not(.paper) { display: none }
  body.reading { padding: 48px 64px }
  .reading main { max-width: none; margin: 0 }
  .reading #sheet { aspect-ratio: auto; height: 510px }`
await shot('public/og.png', 'my handwriting is your problem now', { width: 1200, height: 630 }, card)
await shot('public/og-note.png', 'psst, you got a note', { width: 1200, height: 630 }, card)

const icon = await browser.newPage({ viewport: { width: 180, height: 180 } })
await icon.goto(base)
await icon.setContent('<body style="margin:0;background:#FFC629"><img src="/icon.svg" width="180" height="180">')
await icon.waitForLoadState('networkidle')
await icon.screenshot({ path: 'public/apple-touch-icon.png' })
await browser.close()
