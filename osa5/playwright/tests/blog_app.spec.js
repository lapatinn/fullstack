const { test, expect, describe, beforeEach } = require('@playwright/test')

describe('Blog app', () => {
  beforeEach(async ({ page, request }) => {
    await request.post('http://localhost:3003/api/testing/reset')
    await request.post('http://localhost:3003/api/users', {
      data: {
        name: 'Tester',
        username: 'test',
        password: 'test'
      }
    })

    await page.goto('http://localhost:5173')
  })

  test('front page can be opened', async ({ page }) => {
    await page.goto('http:localhost:5173')

    const locator = page.getByText('The blog site')
    await expect(locator).toBeVisible()
  })

  test('Login form is shown', async ({ page }) => {
    await page.goto('http:localhost:5173')

    const locator = page.getByText('The blog site')
    await expect(locator).toBeVisible()

    const login = page.getByText('Login')
    await expect(login).toBeVisible()
  })
})