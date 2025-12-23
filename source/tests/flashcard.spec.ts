import { test, expect } from '@playwright/test'

test.describe('Flashcard study page', () => {
  test('card flips, enables buttons, and advances to a new unseen card', async ({ page }) => {
    await page.goto('/study')

    const card = page.getByRole('button', { name: /Spanish/ })
    const correctButton = page.getByRole('button', { name: /^Correct$/ })
    const incorrectButton = page.getByRole('button', { name: /^Incorrect$/ })

    await expect(card).toBeVisible()
    const frontText = await page.locator('.flashcard-text').textContent()
    expect(frontText).toBeTruthy()
    const spanish = frontText!.trim()
    const translations: Record<string, string> = {
      'la manzana': 'the apple',
      'el libro': 'the book',
      'la casa': 'the house',
    }
    const expectedEnglish = translations[spanish]
    expect(expectedEnglish).toBeTruthy()

    await expect(correctButton).toBeDisabled()
    await expect(incorrectButton).toBeDisabled()

    await card.click()

    const flippedCard = page.getByRole('button', { name: /English/ })
    const flippedText = await page.locator('.flashcard-text').textContent()
    expect(flippedText?.trim()).toBe(expectedEnglish)
    await expect(correctButton).toBeEnabled()
    await expect(incorrectButton).toBeEnabled()

    await correctButton.click()

    const nextCard = page.getByRole('button', { name: /Spanish/ })
    const nextText = await nextCard.textContent()

    expect(nextText?.trim()).not.toBe(spanish)
    await expect(nextCard).toContainText(/la manzana|el libro|la casa/)

    // Stats reflect the answered card
    await expect(page.getByText(/Studied:\s*1/)).toBeVisible()
    await expect(page.getByText(/Correct:\s*1/)).toBeVisible()
  })

  test('does not repeat cards within a session and shows completion state', async ({ page }) => {
    await page.goto('/study')

    const seen = new Set<string>()

    for (let i = 0; i < 3; i += 1) {
      const card = page.getByRole('button', { name: /Spanish/ })
      const spanish = await card.textContent()
      expect(spanish).toBeTruthy()
      expect(seen.has(spanish!)).toBeFalsy()
      seen.add(spanish!)

      await card.click()
      await page.getByRole('button', { name: /^Correct$/ }).click()
    }

    await expect(page.getByText('Session complete! You have seen all flashcards.')).toBeVisible()
    await expect(page.getByRole('button', { name: 'Restart Session' })).toBeVisible()

    // Stats show full session counts
    await expect(page.getByText(/Studied:\s*3/)).toBeVisible()
    await expect(page.getByText(/Correct:\s*3/)).toBeVisible()
    await expect(page.getByText(/Incorrect:\s*0/)).toBeVisible()
  })
})


