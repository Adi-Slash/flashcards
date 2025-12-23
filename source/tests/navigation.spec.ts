import { test, expect } from '@playwright/test'

test.describe('Navigation and basic pages', () => {
  test('header and nav are visible on all pages', async ({ page }) => {
    await page.goto('/')

    await expect(page.getByRole('heading', { name: 'Spanish Flashcards' })).toBeVisible()

    const links = [
      'Login / Register',
      'Flashcard Study',
      'Review Incorrect',
      'Quiz',
      'Session Statistics',
    ]

    for (const label of links) {
      await expect(page.getByRole('link', { name: label })).toBeVisible()
    }
  })

  test('can navigate to each page via nav links', async ({ page }) => {
    await page.goto('/')

    await page.getByRole('link', { name: 'Login / Register' }).click()
    await expect(page.getByRole('heading', { name: 'Login / Register' })).toBeVisible()

    await page.getByRole('link', { name: 'Flashcard Study' }).click()
    await expect(page.getByRole('heading', { name: 'Flashcard Study' })).toBeVisible()

    await page.getByRole('link', { name: 'Review Incorrect' }).click()
    await expect(page.getByRole('heading', { name: 'Review Incorrect Cards' })).toBeVisible()

    await page.getByRole('link', { name: 'Quiz' }).click()
    await expect(page.getByRole('heading', { name: 'Quiz Mode' })).toBeVisible()

    await page.getByRole('link', { name: 'Session Statistics' }).click()
    await expect(page.getByRole('heading', { name: 'Session Statistics' })).toBeVisible()
  })
})





