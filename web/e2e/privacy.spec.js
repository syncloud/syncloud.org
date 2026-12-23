import { test, expect } from '@playwright/test'

test('anyone finds the Mood app policy from the footer, at the address Google Play links to', async ({ page }) => {
  await page.goto('/')
  await page.getByTestId('footer-privacy').click()
  await page.getByTestId('privacy-mood-link').click()

  await expect(page.getByTestId('mood-privacy-heading')).toHaveText('Syncloud Mood Privacy Policy')
  await expect(page.getByTestId('mood-privacy-effective')).toHaveText('Effective date: 23 December 2026')
  await expect(page).toHaveURL('/mood/privacy')
})

test('the Mood app policy leads back to the site policy', async ({ page }) => {
  await page.goto('/')
  await page.getByTestId('footer-privacy').click()
  await page.getByTestId('privacy-mood-link').click()
  await page.getByTestId('mood-privacy-site-link').click()

  await expect(page.getByTestId('privacy-mood-link')).toBeVisible()
  await expect(page).toHaveURL('/privacy')
})
