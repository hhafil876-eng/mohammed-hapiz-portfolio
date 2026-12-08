import { test, expect } from '@playwright/test'

test('glass hover and scroll effects work with system reduced motion and can be disabled', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const toggle = page.getByRole('button', { name: 'Effects on', exact: true })
  await expect(toggle).toHaveAttribute('aria-pressed', 'true')
  const card = page.locator('#about .pro-box').first()
  await card.scrollIntoViewIfNeeded()
  await expect.poll(() => card.evaluate(el => el.getAnimations().some(a => a.id === 'portfolio-scroll-reveal'))).toBe(true)
  await card.hover()
  await expect.poll(() => card.evaluate(el => getComputedStyle(el).translate)).toBe('0px -7px')
  expect(await card.evaluate(el => getComputedStyle(el).backdropFilter)).toContain('blur')
  await page.screenshot({ path: 'qa/glass-hover-desktop.png' })
  await toggle.click()
  await expect(page.locator('html')).toHaveAttribute('data-effects', 'off')
  await expect.poll(() => card.evaluate(el => el.getAnimations().filter(a => a.id === 'portfolio-scroll-reveal').length)).toBe(0)
  await page.reload()
  await expect(page.getByRole('button', { name: 'Effects off', exact: true })).toHaveAttribute('aria-pressed', 'false')
})

test('sections use distinct directional and pop reveals without horizontal overflow', async ({ page }) => {
  await page.goto('/')
  for (const [selector, kind] of [
    ['#about .reveal-box', 'up'],
    ['#about .pro-box', 'left'],
    ['#skills .detail-panel', 'pop'],
    ['#projects .project-panel:nth-child(2)', 'right'],
    ['#achievements .achievement-exhibit', 'pop'],
    ['#contact .contact-form-col', 'right'],
  ]) await expect(page.locator(selector).first()).toHaveAttribute('data-scroll-reveal', kind)
  await page.setViewportSize({ width: 390, height: 844 })
  const project = page.locator('#projects .project-panel').nth(1)
  await project.scrollIntoViewIfNeeded()
  await expect.poll(() => project.evaluate(el => el.getAnimations().some(a => a.id === 'portfolio-scroll-reveal'))).toBe(true)
  expect(await project.evaluate(el => el.getAnimations().find(a => a.id === 'portfolio-scroll-reveal').effect.getKeyframes()[0].opacity)).toBe('0')
  await expect(project).toHaveCSS('opacity', '1')
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
})
