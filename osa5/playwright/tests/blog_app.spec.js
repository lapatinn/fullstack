const { test, expect, describe, beforeEach } = require('@playwright/test')
const { loginWith, resetAndPostUsers, addBlog } = require('./helper')

describe('Login', () => {
  beforeEach(async ({ page, request }) => {
    await resetAndPostUsers(request)
    await page.goto('http://localhost:5173')
  })

  test('Succeeds with correct credentials', async ({ page }) => {
    await loginWith(page, 'test', 'test')
    await expect(page.getByText('Login successful!')).toBeVisible()
  })

  test('Fails with wrong credentials', async ({ page }) => {
    await loginWith(page, 'wrong', 'wrong')
    await expect(page.getByText('Wrong credentials!')).toBeVisible()
  })
})

describe('When logged in', () => {
  beforeEach(async ({ page, request }) => {
    await resetAndPostUsers(request)
    await page.goto('http:localhost:5173')
    await loginWith(page, 'test', 'test')
  })

  test('A new blog can be added', async ({ page }) => {
    await addBlog(page, 'Blog title', 'John tester', 'www.test.com')
    await expect(page.getByText('Blog title')).toBeVisible()
  })

  test('Liking a blog increases likes', async ({ page }) => {
    await addBlog(page, 'Blog title', 'John tester', 'www.test.com')
    await expect(page.getByText('Blog title')).toBeVisible()

    await page.getByRole('link', { name: 'Blog title' }).click()
    await expect(page.getByText('Likes: 0')).toBeVisible()
    await page.getByRole('button', { name: 'Like' }).click()
    await expect(page.getByText('Likes: 1')).toBeVisible()
  })

  test('Deleting a blog removes blog from list', async ({ page }) => {
    await addBlog(page, 'Blog title', 'John tester', 'www.test.com')
    await page.getByRole('link', { name: 'Blog title' }).click()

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
    await addBlog(page, 'Blog title', 'John tester', 'www.test.com')
    await page.getByRole('button', { name: 'Log out' }).click()
    await loginWith(page, 'test2', 'test')

    await expect(page.getByText('Login successful!')).toBeVisible()

    await page.getByRole('link', { name: 'Blog title' }).click()
    await expect(page.getByRole('button', { name: 'Delete' })).not.toBeVisible()

  })
})