const { test, expect, describe, beforeEach } = require('@playwright/test')

describe('Front page', () => {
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

describe('Login', () => {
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

  test('Succeeds with correct credentials', async ({ page }) => {
    await page.goto('http:localhost:5173')
    const locator = await page.getByText('Login')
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
  beforeEach(async ({ page, request }) => {
    await request.post('http://localhost:3003/api/testing/reset')
    await request.post('http://localhost:3003/api/users', {
      data: {
        name: 'Tester',
        username: 'test',
        password: 'test'
      }
    })

    await request.post('http://localhost:3003/api/users', {
      data: {
        name: 'Tester2',
        username: 'test2',
        password: 'test'
      }
    })

    await page.goto('http:localhost:5173')

    await page.getByRole('textbox').first().fill('test')
    await page.getByRole('textbox').last().fill('test')
    await page.getByRole('button', { name: 'Log in' }).click()

    await expect(page.getByText('Logged in as Tester')).toBeVisible()
  })

  test('A new blog can be added', async ({ page }) => {
    await page.goto('http:localhost:5173')
    await page.getByRole('button', { name: 'Add blog' }).click()

    const textBoxes = await page.getByRole('textbox').all()

    await textBoxes[0].fill('Blog title')
    await textBoxes[1].fill('John tester')
    await textBoxes[2].fill('www.omgomgomg.com')

    await page.getByRole('button', { name: 'Send' }).click()
    await expect(page.getByText('Blog title')).toBeVisible()
  })

  test('Liking a blog increases likes', async ({ page }) => {
    await page.goto('http:localhost:5173')
    await page.getByRole('button', { name: 'Add blog' }).click()

    const textBoxes = await page.getByRole('textbox').all()

    await textBoxes[0].fill('Blog title')
    await textBoxes[1].fill('John tester')
    await textBoxes[2].fill('www.test.com')

    await page.getByRole('button', { name: 'Send' }).click()
    await expect(page.getByText('Blog title')).toBeVisible()


    await page.getByRole('button', { name: 'View' }).click()
    await expect(page.getByText('Likes: 0')).toBeVisible()

    await page.getByRole('button', { name: 'Like' }).click()
    await expect(page.getByText('Likes: 1')).toBeVisible()
  })

  test('Deleting a blog removes blog from list', async ({ page }) => {
    await page.goto('http:localhost:5173')
    await page.getByRole('button', { name: 'Add blog' }).click()

    const textBoxes = await page.getByRole('textbox').all()

    await textBoxes[0].fill('Blog title')
    await textBoxes[1].fill('John tester')
    await textBoxes[2].fill('www.test.com')

    await page.getByRole('button', { name: 'Send' }).click()
    await expect(page.getByText('Blog title')).toBeVisible()


    await page.getByRole('button', { name: 'View' }).click()

    page.once('dialog', async (dialog) => {
      expect(dialog.type()).toContain('confirm')
      expect(dialog.message()).toContain('Confirm delete?')
      await dialog.accept()
    })

    await expect(page.getByRole('button', { name: 'Delete' })).toBeVisible()
    await page.getByRole('button', { name: 'Delete' }).click()

    await expect(page.getByText(`Blog 'Blog title' deleted!`)).toBeVisible()
  })

  test('Only the creator of a blog can see the deleteee button', async ({ page }) => {
    await page.goto('http:localhost:5173')
    await page.getByRole('button', { name: 'Add blog' }).click()

    const textBoxes = await page.getByRole('textbox').all()

    await textBoxes[0].fill('Blog title')
    await textBoxes[1].fill('John tester')
    await textBoxes[2].fill('www.test.com')

    await page.getByRole('button', { name: 'Send' }).click()
    await expect(page.getByText('Blog title')).toBeVisible()

    await page.getByRole('button', { name: 'Log out' }).click()

    await page.getByRole('textbox').first().fill('test2')
    await page.getByRole('textbox').last().fill('test')
    await page.getByRole('button', { name: 'Log in' }).click()

    await expect(page.getByText('Logged in as Tester2')).toBeVisible()

    await page.getByRole('button', { name: 'View' }).click()
    await expect(page.getByRole('button', { name: 'Delete' })).not.toBeVisible()

  })
})