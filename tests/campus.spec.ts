import { test, expect, type Page } from '@playwright/test'

async function stored(page: Page) {
  return page.evaluate(() => JSON.parse(localStorage.getItem('campus-pulse-v1')!))
}
async function navigate(page: Page, name: 'pulse' | 'radar' | 'play' | 'saved') {
  const mobile = (page.viewportSize()?.width || 1440) < 761
  await (mobile ? page.locator('.mobile-nav') : page.locator('.main-nav'))
    .getByRole('button', {
      name:
        name === 'pulse'
          ? mobile
            ? 'Pulse'
            : 'The pulse'
          : name === 'radar'
            ? mobile
              ? 'Radar'
              : 'Campus radar'
            : name === 'play'
              ? mobile
                ? 'Play'
                : 'Play & earn'
              : mobile
                ? 'Saved'
                : 'Saved pulses',
      exact: true,
    })
    .click()
}
test.beforeEach(async ({ page }) => {
  await page.goto('/')
})

test('seeded feed, time filters, category, trust, search and empty state', async ({ page }) => {
  await expect(page.locator('.post-card')).toHaveCount(9)
  await expect(page.getByRole('heading', { name: 'The campus is talking.' })).toBeVisible()
  await page.getByRole('button', { name: 'Yesterday', exact: true }).click()
  await expect(page.locator('.post-card')).toHaveCount(3)
  await page.getByRole('button', { name: 'Trending', exact: true }).click()
  await expect(page.locator('.post-card')).toHaveCount(12)
  await page
    .getByRole('combobox', { name: 'Filter by trust source' })
    .selectOption('Official / Verified')
  await expect(page.locator('.post-card')).toHaveCount(2)
  await page.getByRole('combobox', { name: 'Filter by trust source' }).selectOption('Unconfirmed')
  await expect(page.locator('.post-card')).toHaveCount(1)
  await page.getByRole('button', { name: 'Clear', exact: true }).click()
  await page.getByRole('combobox', { name: 'Filter by category' }).selectOption('Ask campus')
  await expect(page.locator('.post-card')).toHaveCount(2)
  await page.getByRole('button', { name: 'Clear', exact: true }).click()
  await page.getByRole('textbox', { name: 'Search your campus' }).fill('emotional support biscuits')
  await expect(page.locator('.post-card')).toHaveCount(1)
  await page.getByRole('textbox', { name: 'Search your campus' }).fill('zzzznotacampuspost')
  await expect(page.getByRole('heading', { name: 'A quiet corner of campus.' })).toBeVisible()
  await page.getByRole('button', { name: 'Back to the whole pulse' }).click()
  await expect(page.locator('.post-card')).toHaveCount(9)
})

test('upvotes, replies and bookmarks persist without repeat reward farming', async ({ page }) => {
  const first = page.locator('.post-card').first()
  await first.getByRole('button', { name: 'Upvote post by Riya Verma', exact: true }).click()
  await expect(first.locator('.reaction-button')).toHaveText('49')
  await first.getByRole('button', { name: 'Save post by Riya Verma', exact: true }).click()
  await first.locator('.comment-button').click()
  await first
    .getByRole('textbox', { name: 'Reply to Riya Verma' })
    .fill('Can’t wait to hear everyone perform!')
  await first.getByRole('button', { name: 'Send reply', exact: true }).click()
  await expect(first.getByText('Can’t wait to hear everyone perform!')).toBeVisible()
  expect((await stored(page)).xp.aarav).toBe(7)
  await page.reload()
  await expect(first.locator('.reaction-button')).toHaveText('49')
  await expect(
    first.getByRole('button', { name: 'Unsave post by Riya Verma', exact: true }),
  ).toHaveAttribute('aria-pressed', 'true')
  await first
    .getByRole('button', { name: 'Remove upvote from post by Riya Verma', exact: true })
    .click()
  await first.getByRole('button', { name: 'Upvote post by Riya Verma', exact: true }).click()
  expect((await stored(page)).xp.aarav).toBe(7)
  await navigate(page, 'saved')
  await expect(page.locator('.post-card')).toHaveCount(1)
  await page
    .locator('.post-card')
    .getByRole('button', { name: 'Unsave post by Riya Verma', exact: true })
    .click()
  await expect(page.getByRole('heading', { name: 'Keep the good stuff close.' })).toBeVisible()
})

test('radar spots filter the feed and hangout joins persist', async ({ page }) => {
  await navigate(page, 'radar')
  await page.getByRole('button', { name: 'Explore Ground', exact: true }).click()
  await expect(page.locator('.post-card')).toHaveCount(2)
  const hangout = page.locator('.post-card').filter({ hasText: 'Two spare rackets' })
  await hangout.getByRole('button', { name: 'I’m in', exact: true }).click()
  await expect(hangout.getByRole('button', { name: 'Going', exact: true })).toBeVisible()
  await expect(hangout.getByText('5 going')).toBeVisible()
  expect((await stored(page)).xp.aarav).toBe(5)
  await page.reload()
  await navigate(page, 'radar')
  await page.getByRole('button', { name: 'Explore Ground', exact: true }).click()
  await expect(hangout.getByRole('button', { name: 'Going', exact: true })).toBeVisible()
  await page.locator('.radar-spot').filter({ hasText: 'All Spots' }).click()
  await expect(page.locator('.post-card')).toHaveCount(12)
})

test('student publishing, accountable pseudonyms and club lead permissions', async ({ page }) => {
  await page.locator('.inline-composer').click()
  const dialog = page.getByRole('dialog')
  await expect(dialog.locator('option[value="Official / Verified"]')).toBeDisabled()
  await dialog.getByRole('combobox', { name: 'Category', exact: true }).selectOption('Confessions')
  await dialog.getByRole('checkbox', { name: 'Use my campus pseudonym' }).check()
  await dialog
    .getByRole('textbox', { name: 'What’s happening on campus?' })
    .fill('I secretly love the library’s rainy-day silence.')
  await dialog.getByRole('combobox', { name: 'Campus spot' }).selectOption('Library')
  await dialog.getByRole('button', { name: 'Post pulse' }).click()
  const first = page.locator('.post-card').first()
  await expect(first.locator('.author-name')).toContainText('Midnight Maple')
  await expect(
    first.getByText('Private to peers. Accountable to a verified college account.'),
  ).toBeVisible()
  await expect(first).not.toContainText('Aarav Sharma')
  expect((await stored(page)).xp.aarav).toBe(20)
  await page.getByRole('button', { name: 'Switch demo account', exact: true }).click()
  await page.locator('.account-option').filter({ hasText: 'Riya Verma' }).click()
  await page.locator('.inline-composer').click()
  await dialog
    .getByRole('combobox', { name: 'Source / trust label' })
    .selectOption('Official / Verified')
  await dialog
    .getByRole('textbox', { name: 'What’s happening on campus?' })
    .fill('Official: Debate registrations are now open!')
  await dialog.getByRole('button', { name: 'Post pulse' }).click()
  await expect(first.getByText('Official / Verified', { exact: true })).toBeVisible()
  await expect(first.getByText('Riya Verma', { exact: true })).toBeVisible()
  expect((await stored(page)).xp.riya).toBe(20)
  await page.reload()
  expect((await stored(page)).accountId).toBe('riya')
  await expect(first).toContainText('Debate registrations')
})

test('three-question quiz awards XP once and keeps results after reload', async ({ page }) => {
  await navigate(page, 'play')
  await page.getByRole('button', { name: 'B Seminar Hall', exact: true }).click()
  await page.getByRole('button', { name: 'Next question', exact: true }).click()
  await page.getByRole('button', { name: 'C ₹10 masala chai', exact: true }).click()
  await page.getByRole('button', { name: 'Next question', exact: true }).click()
  await page
    .getByRole('button', { name: 'C A verified college account behind it', exact: true })
    .click()
  await page.getByRole('button', { name: 'Finish & earn XP', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Certified campus insider.' })).toBeVisible()
  expect((await stored(page)).xp.aarav).toBe(30)
  await expect(page.locator('.leader-row.is-you .leader-xp')).toContainText('150')
  await page.reload()
  await navigate(page, 'play')
  await expect(page.getByRole('heading', { name: 'Certified campus insider.' })).toBeVisible()
  expect((await stored(page)).xp.aarav).toBe(30)
})

test('creative challenge submissions and votes persist', async ({ page }) => {
  await navigate(page, 'play')
  await page
    .getByRole('textbox', { name: 'Your take on campus life' })
    .fill('One degree. A million chai breaks.')
  await page.getByRole('button', { name: 'Enter challenge', exact: true }).click()
  await expect(page.getByText('Your caption is in. Your XP is too.')).toBeVisible()
  await page.getByRole('button', { name: 'Vote for Dev Patel caption', exact: true }).click()
  expect((await stored(page)).xp.aarav).toBe(32)
  await page.reload()
  await navigate(page, 'play')
  await expect(page.getByText('Your caption is in. Your XP is too.')).toBeVisible()
  await expect(
    page.getByRole('button', { name: 'Remove vote for Dev Patel caption', exact: true }),
  ).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByRole('textbox', { name: 'Your take on campus life' })).toHaveCount(0)
})

test('notification controls and reset restore a clean demo', async ({ page }) => {
  await page.getByRole('button', { name: 'Campus notifications' }).click()
  await page.getByRole('button', { name: 'Mark all read' }).click()
  await expect(page.locator('.notification-bell i')).toHaveCount(0)
  await page.keyboard.press('Escape')
  await page.locator('.inline-composer').click()
  await page
    .getByRole('textbox', { name: 'What’s happening on campus?' })
    .fill('A temporary pulse for the reset check.')
  await page.getByRole('button', { name: 'Post pulse' }).click()
  await page.getByRole('button', { name: 'Switch demo account', exact: true }).click()
  await page.keyboard.press('Escape')
  if ((page.viewportSize()?.width || 1440) < 761) {
    await page.getByRole('button', { name: 'Switch demo account', exact: true }).click()
  }
  await page.getByRole('button', { name: 'Reset demo data', exact: true }).click()
  await page
    .getByRole('dialog')
    .getByRole('button', { name: 'Reset demo data', exact: true })
    .click()
  expect((await stored(page)).posts).toHaveLength(12)
  expect((await stored(page)).xp.aarav).toBe(0)
  expect((await stored(page)).notificationsRead).toBe(false)
  await expect(page.locator('.post-card')).toHaveCount(9)
})

test('responsive pages have no horizontal overflow or browser errors', async ({
  page,
}, testInfo) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  for (const currentView of ['pulse', 'radar', 'play'] as const) {
    await navigate(page, currentView)
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth))
      .toBe(true)
    await page.screenshot({
      path: `test-results/${testInfo.project.name}-${currentView}.png`,
      scale: 'css',
      fullPage: currentView !== 'pulse',
    })
    const originalSize = page.viewportSize()!
    for (const width of [320, 768, 1024]) {
      await page.setViewportSize({ width, height: 900 })
      await expect
        .poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth))
        .toBe(true)
    }
    await page.setViewportSize(originalSize)
  }
  expect(errors).toEqual([])
})

test('malformed localStorage recovers safely', async ({ page }) => {
  await page.evaluate(() => localStorage.setItem('campus-pulse-v1', '{broken json'))
  await page.reload()
  await expect(page.locator('.post-card')).toHaveCount(9)
  expect((await stored(page)).posts).toHaveLength(12)
})
