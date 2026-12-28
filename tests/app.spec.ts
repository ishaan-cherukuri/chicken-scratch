import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

/** Scribbles a zigzag that no built-in letter looks like. */
async function scribble(page: Page) {
  const pad = page.locator('#pad')
  await pad.scrollIntoViewIfNeeded()
  const box = (await pad.boundingBox())!
  const at = (x: number, y: number) => [box.x + box.width * x, box.y + box.height * y] as const
  await page.mouse.move(...at(0.2, 0.4))
  await page.mouse.down()
  for (const [x, y] of [[0.4, 0.7], [0.5, 0.4], [0.7, 0.7]]) await page.mouse.move(...at(x, y), { steps: 4 })
  await page.mouse.up()
}

async function setWords(page: Page, words: string) {
  await page.getByRole('button', { name: 'Change the words' }).click()
  await page.getByLabel('What the note says').fill(words)
  await page.getByRole('button', { name: 'Done' }).click()
}

const tooWide = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth > innerWidth)

test('drawing one letter changes every copy of it', async ({ page }) => {
  await page.goto('/')
  await setWords(page, 'happy hippo')
  await expect(page.locator('#sheet .mine')).toHaveCount(0)
  await scribble(page)
  await expect(page.locator('#sheet .mine')).toHaveCount(2)
  await expect(page.locator('#status')).toContainText('1 of 6')
  await expect(page.locator('#next')).toBeInViewport({ ratio: 1 })
  await page.getByRole('button', { name: 'Next letter' }).click()
  await expect(page.locator('#ask')).toHaveText('Draw your “a”')
  await page.reload()
  await expect(page.locator('#sheet .mine')).toHaveCount(2)
})

test('a link opens in a clean browser and can be answered', async ({ page, browser }) => {
  const errors: string[] = []
  await page.goto('/')
  await setWords(page, 'hé <b>🐔</b>')
  await scribble(page)
  await page.getByRole('button', { name: 'Send it' }).click()
  const url = await page.getByLabel('Send this link').inputValue()
  expect(url.length).toBeLessThanOrEqual(1900)

  const friend = await (await browser.newContext()).newPage()
  friend.on('pageerror', (e) => errors.push(e.message))
  friend.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  await friend.goto(url)
  await expect(friend.getByRole('img', { name: 'Handwritten note: hé <b>🐔</b>' })).toBeVisible()
  await expect(friend.locator('#sheet .mine')).toHaveCount(1)
  await expect(friend.locator('#sheet text')).toHaveText('🐔')
  expect(await tooWide(friend)).toBe(false)
  await friend.getByRole('link', { name: 'Write back' }).click()
  await expect(friend.locator('#sheet')).toHaveAttribute('aria-label', 'Handwritten note: got your note')
  await expect(friend).toHaveURL(/\/$/)
  expect(errors).toEqual([])
})

test('rubbing out and erasing give letters back to the chicken', async ({ page }) => {
  await page.goto('/')
  await scribble(page)
  await expect(page.locator('#sheet .mine')).not.toHaveCount(0)
  await page.getByRole('button', { name: 'Rub out' }).click()
  await expect(page.locator('#sheet .mine')).toHaveCount(0)
  await scribble(page)
  await page.getByRole('button', { name: 'Erase my letters' }).click()
  await expect(page.locator('#sheet .mine')).not.toHaveCount(0)
  await page.getByRole('button', { name: 'Really erase' }).click()
  await expect(page.locator('#sheet .mine')).toHaveCount(0)
})

test('a broken link explains itself', async ({ page }) => {
  await page.goto('/n#nonsense')
  await expect(page.getByRole('heading', { name: 'This note got torn' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Write a note' })).toBeVisible()
})

test('blank and huge notes are handled', async ({ page }) => {
  await page.goto('/')
  await setWords(page, '   ')
  await expect(page.locator('#sheet')).not.toHaveAttribute('aria-label', 'Handwritten note:    ')
  await setWords(page, 'wide '.repeat(100))
  await expect(page.locator('#sheet g')).toHaveCount(192)
  expect(await tooWide(page)).toBe(false)
})

test('the keyboard alone can write and send', async ({ page }) => {
  await page.goto('/')
  await page.locator('#edit').focus()
  await page.keyboard.press('Enter')
  await page.keyboard.type('hello')
  await page.keyboard.press('Escape')
  await expect(page.locator('#edit')).toBeFocused()
  await page.locator('#send').focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toBeHidden()
})

test('no accessibility violations', async ({ page }) => {
  await page.goto('/')
  await scribble(page)
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  await page.getByRole('button', { name: 'Send it' }).click()
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  await page.goto(await page.getByLabel('Send this link').inputValue())
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
})

test('the note saves as a picture and the link copies', async ({ page, browserName, context }) => {
  test.skip(browserName !== 'chromium', 'WebKit has no clipboard permission in tests')
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/')
  await scribble(page)
  await page.getByRole('button', { name: 'Send it' }).click()
  await page.getByRole('button', { name: 'Copy link' }).click()
  await expect(page.locator('#copied')).toContainText('Copied')
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(await page.getByLabel('Send this link').inputValue())
  const [file] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Save as picture' }).click()])
  expect(file.suggestedFilename()).toBe('note.png')
  await file.saveAs('test-results/note.png')
})
