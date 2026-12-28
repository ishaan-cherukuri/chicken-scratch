import { encode, letters, MAX_TEXT, needed } from './note'
import { createPad } from './pad'
import { $, onResize } from './page'
import { drawSheet, glyphSvg, own, picture } from './sheet'
import { isGlyph, type Hand } from './strokes'

const store = {
  get(key: string): string | null {
    try {
      return localStorage.getItem(key)
    } catch {
      return null
    }
  },
  set(key: string, value: string) {
    try {
      localStorage.setItem(key, value)
    } catch {
      // Private mode or full disk: the note still works, it just is not remembered.
    }
  },
}

function loadHand(): Hand {
  try {
    const saved: unknown = JSON.parse(store.get('hand') ?? '{}')
    return Object.fromEntries(Object.entries(saved ?? {}).filter(([, g]) => isGlyph(g)))
  } catch {
    return {}
  }
}

function starter(): string {
  const now = new Date()
  const newYear = (now.getMonth() === 11 && now.getDate() > 20) || (now.getMonth() === 0 && now.getDate() < 11)
  return newYear ? 'happy new year, nerd' : 'you still owe me a taco'
}

const replying = new URLSearchParams(location.search).has('reply')
if (replying) history.replaceState(null, '', '/')

const sheet = $<SVGSVGElement>('#sheet')
const words = $<HTMLTextAreaElement>('#words')
const edit = $<HTMLButtonElement>('#edit')
const tray = $('#tray')
const next = $<HTMLButtonElement>('#next')
const rub = $<HTMLButtonElement>('#rub')
const dialog = $<HTMLDialogElement>('#sent')
const link = $<HTMLInputElement>('#link')
const share = $<HTMLButtonElement>('#share')

let hand = loadHand()
let text = replying ? 'got your note' : (store.get('text') ?? starter())
let current = ''

const undrawn = () => needed(text).filter((ch) => !own(hand, ch))

const pad = createPad($<SVGSVGElement>('#pad'), (stroke) => {
  hand[current] = [...(own(hand, current) ?? []), stroke]
  save()
  drawSheet(sheet, text, hand, { write: (ch) => ch === current })
  refresh()
})

const save = () => store.set('hand', JSON.stringify(hand))

function pick(ch: string) {
  current = ch
  pad.show(own(hand, ch) ?? [])
  const capital = ch.toLowerCase() !== ch
  $('#ask').textContent = `Draw your ${capital ? 'capital ' : ''}“${ch}”`
  refresh()
  // Scroll the tray only, never the page.
  const chip = tray.querySelector<HTMLElement>('[aria-current]')
  if (chip) tray.scrollLeft = chip.offsetLeft - tray.clientWidth / 2 + chip.offsetWidth / 2
}

function refresh() {
  const all = needed(text)
  const left = undrawn().length
  const focused = tray.contains(document.activeElement)
  tray.replaceChildren(
    ...all.map((ch) => {
      const glyph = own(hand, ch)
      const chip = document.createElement('button')
      chip.type = 'button'
      chip.className = glyph ? 'chip mine' : 'chip'
      chip.setAttribute('aria-label', `${ch}, ${glyph ? 'yours' : 'not drawn yet'}`)
      if (ch === current) chip.setAttribute('aria-current', 'true')
      chip.append(glyph ? glyphSvg(glyph) : ch)
      chip.addEventListener('click', () => pick(ch))
      return chip
    }),
  )
  if (focused) tray.querySelector<HTMLElement>('[aria-current]')?.focus()

  const status = $('#status')
  const message =
    left === all.length
      ? 'A chicken wrote this. Draw a letter to take over.'
      : left
        ? `${all.length - left} of ${all.length} letters are yours. The chicken writes the rest.`
        : 'Every letter is yours. Go on, send it.'
  if (status.textContent !== message) status.textContent = message
  // Until something is drawn, the pad is the thing to do, not the button.
  $('#send').className = left < all.length ? 'primary' : 'plain'
  rub.disabled = !own(hand, current)
  const more = undrawn().some((ch) => ch !== current)
  if (!more && document.activeElement === next) $('#send').focus()
  next.hidden = !more
}

function setText(value: string) {
  text = value
  store.set('text', text)
  if (!needed(text).includes(current)) pick(undrawn()[0] ?? needed(text)[0])
  else refresh()
}

function editing(on: boolean) {
  words.hidden = !on
  edit.textContent = on ? 'Done' : 'Change the words'
  if (on) {
    words.value = text
    words.focus()
    words.select()
  } else {
    pick(undrawn()[0] ?? needed(text)[0])
    drawSheet(sheet, text, hand, { write: () => true })
  }
}

words.addEventListener('input', () => {
  const typed = letters(words.value)
  if (typed.length > MAX_TEXT) words.value = typed.slice(0, MAX_TEXT).join('')
  if (words.value.trim()) setText(words.value)
})
words.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' || (e.key === 'Enter' && (e.metaKey || e.ctrlKey))) {
    editing(false)
    edit.focus()
  }
})
edit.addEventListener('click', () => editing(!!words.hidden))
sheet.addEventListener('click', () => editing(true))

next.addEventListener('click', () => {
  // Carry on from here, then loop back for anything skipped.
  const all = needed(text)
  const at = all.indexOf(current)
  const ch = [...all.slice(at + 1), ...all.slice(0, at)].find((c) => !own(hand, c))
  if (ch) pick(ch)
})
rub.addEventListener('click', () => {
  hand = Object.fromEntries(Object.entries(hand).filter(([ch]) => ch !== current))
  save()
  pad.show([])
  drawSheet(sheet, text, hand)
  refresh()
})

$('#send').addEventListener('click', () => {
  if (!words.hidden) editing(false)
  const prefix = `${location.origin}/n#`
  link.value = prefix + encode({ text, hand }, 1900 - prefix.length)
  $<HTMLAnchorElement>('#peek').href = link.value
  $('#copied').textContent = ''
  dialog.showModal()
  link.scrollLeft = 0
  ;(share.hidden ? $('#copy') : share).focus()
})

const canShare = 'share' in navigator && matchMedia('(pointer: coarse)').matches
share.hidden = !canShare
$('#copy').classList.toggle('primary', !canShare)
share.addEventListener('click', () => {
  // Closing the share sheet rejects. That is a choice, not an error.
  navigator.share({ url: link.value }).catch(() => undefined)
})
$('#copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(link.value)
    $('#copied').textContent = 'Copied. Now paste it to someone.'
  } catch {
    link.focus()
    link.select()
    $('#copied').textContent = 'Your browser said no. The link is selected, so copy it by hand.'
  }
})
$('#save').addEventListener('click', async () => {
  try {
    const file = new File([await picture(text, hand)], 'note.png', { type: 'image/png' })
    if (canShare && navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file] }).catch(() => undefined)
      return
    }
    const a = document.createElement('a')
    a.href = URL.createObjectURL(file)
    a.download = file.name
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 10_000)
  } catch {
    $('#copied').textContent = 'The picture did not work. Try a screenshot of the note.'
  }
})
$('#close').addEventListener('click', () => dialog.close())
dialog.addEventListener('click', (e) => {
  if (e.target === dialog) dialog.close()
})

const forget = $<HTMLButtonElement>('#forget')
forget.addEventListener('click', () => {
  if (!forget.dataset.sure) {
    forget.dataset.sure = 'yes'
    forget.textContent = 'Really erase them? Press again'
    return
  }
  hand = {}
  save()
  delete forget.dataset.sure
  forget.textContent = 'Letters erased'
  pick(needed(text)[0])
  drawSheet(sheet, text, hand)
})
forget.addEventListener('blur', () => {
  delete forget.dataset.sure
  forget.textContent = 'Erase my letters from this device'
})

pick(undrawn()[0] ?? needed(text)[0])
drawSheet(sheet, text, hand, { write: () => true })
onResize(sheet, () => drawSheet(sheet, text, hand))
