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

  describe('Login', () => {
    test('Succeeds with correct credentials', async ({ page }) => {
      await page.goto('http:localhost:5173')
      const locator = page.getByText('Login')
      await expect(locator).toBeVisible()

      await page.getByRole('textbox').first().fill('test')
      await page.getByRole('textbox').last().fill('test')
      await page.getByRole('button', { name: 'Log in' }).click()

      await expect(page.getByText('Logged in as Tester')).toBeVisible()
    })

    test('Fails with wrong credentials', async ({ page }) => {
      await page.goto('http:localhost:5173')

      await page.getByRole('textbox').first().fill('wrong')
      await page.getByRole('textbox').last().fill('wrong')
      await page.getByRole('button', { name: 'Log in' }).click()

      await expect(page.getByText('Wrong credentials!')).toBeVisible()
    })
  })

  describe('When logged in', () => {
    test('A new blog can be added', async ({ page }) => {
      await page.goto('http:localhost:5173')

      const locator = page.getByText('Login')
      await expect(locator).toBeVisible()

      await page.getByRole('textbox').first().fill('test')
      await page.getByRole('textbox').last().fill('test')
      await page.getByRole('button', { name: 'Log in' }).click()

      await page.getByRole('button', { name: 'Add blog' }).click()

      const textBoxes = await page.getByRole('textbox').all()

      await textBoxes[0].fill('Blog title')
      await textBoxes[1].fill('John tester')
      await textBoxes[2].fill('www.omgomgomg.com')

      await page.getByRole('button', { name: 'Send' }).click()
      await expect(page.getByText('Blog title')).toBeVisible()


    })
  })
})