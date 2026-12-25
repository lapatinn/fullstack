const loginWith = async (page, username, password) => {
  await page.getByRole('link', {name: 'Log in'}).click()
  await page.getByRole('textbox').first().fill(username)
  await page.getByRole('textbox').last().fill(password)
  await page.getByRole('button', { name: 'Log in' }).click()
}

const resetAndPostUsers = async (request) => {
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
}

const addBlog = async (page, title, author, url) => {
  await page.getByRole('link', { name: 'Add blog' }).click()

  const textBoxes = await page.getByRole('textbox').all()

  await textBoxes[0].fill(title)
  await textBoxes[1].fill(author)
  await textBoxes[2].fill(url)

  await page.getByRole('button', { name: 'Send' }).click()
}

export { loginWith, resetAndPostUsers, addBlog }