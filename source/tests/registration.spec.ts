import { test, expect } from '@playwright/test'

const ROOT_KEY = 'spanishFlashcards:v1'

test.describe('User registration', () => {
  test('can register a new user and data persists in LocalStorage', async ({ page }) => {
    await page.goto('/')

    const username = `user_${Date.now()}`
    const password = 'secret123!'

    await page.getByRole('button', { name: 'Register' }).click()

    await page.getByLabel('Username').fill(username)
    await page.getByLabel('Password').fill(password)
    await page.getByRole('button', { name: 'Create Account' }).click()

    await expect(
      page.getByText(`Welcome, ${username}! Your account has been created.`),
    ).toBeVisible()

    const stored = await page.evaluate((key) => {
      return window.localStorage.getItem(key)
    }, ROOT_KEY)

    expect(stored).not.toBeNull()

    const parsed = JSON.parse(stored!)
    expect(Array.isArray(parsed.users)).toBeTruthy()
    expect(parsed.users.some((u: any) => u.username === username)).toBeTruthy()

    await page.reload()

    const storedAfterReload = await page.evaluate((key) => {
      return window.localStorage.getItem(key)
    }, ROOT_KEY)

    expect(storedAfterReload).toBe(stored)
  })

  test('rejects duplicate usernames with feedback', async ({ page }) => {
    await page.goto('/')

    const username = `dup_${Date.now()}`
    const password = 'secret123!'

    await page.getByRole('button', { name: 'Register' }).click()
    await page.getByLabel('Username').fill(username)
    await page.getByLabel('Password').fill(password)
    await page.getByRole('button', { name: 'Create Account' }).click()

    await expect(
      page.getByText(`Welcome, ${username}! Your account has been created.`),
    ).toBeVisible()

    await page.getByLabel('Username').fill(username)
    await page.getByLabel('Password').fill(password)
    await page.getByRole('button', { name: 'Create Account' }).click()

    await expect(
      page.getByText('That username is already taken. Please choose another one.'),
    ).toBeVisible()
  })
})





