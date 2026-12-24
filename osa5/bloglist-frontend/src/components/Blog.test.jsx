import { render, screen } from '@testing-library/react'
import { expect } from 'vitest'
import userEvent from '@testing-library/user-event'
import Blog from './Blog'
import BlogForm from './BlogForm'

test('Only renders blog info and likes for non-logged user', () => {
  const blog = {
    title: 'Component testing',
    author: 'John Component',
    url: 'component.com',
    user: { name: 'Jauri' },
    likes: 0,
  }

  const mockHandler = vi.fn()

  render(<Blog
    blog={blog}
    handleLike={mockHandler}
    handleDelete={mockHandler}
    handleAccessCheck={mockHandler}
  />)
  expect(screen.getByText('John Component: Component testing')).toBeDefined()
  expect(screen.queryByText('Url: component.com')).toBeDefined()

  expect(screen.getByText('Added by: Jauri')).toBeDefined()
  expect(screen.getByText('Likes: 0')).toBeDefined()
  expect(screen.queryByRole('button', { name: 'Like' })).toBeNull()
})

test('Only renders like button for logged user who isnt the creator', () => {
  const blog = {
    title: 'Component testing',
    author: 'John Component',
    url: 'component.com',
    user: { name: 'Jauri' },
    likes: 0,
  }

  const mockHandler = vi.fn()
  const mockAccess = vi.fn().mockReturnValue(false)
  const user = userEvent.setup()

  render(<Blog
    blog={blog}
    handleLike={mockHandler}
    handleDelete={mockHandler}
    handleAccessCheck={mockAccess}
    user={user}
  />)

  expect(screen.getByText('John Component: Component testing')).toBeDefined()
  expect(screen.queryByText('Url: component.com')).toBeDefined()

  expect(screen.getByText('Added by: Jauri')).toBeDefined()
  expect(screen.getByText('Likes: 0')).toBeDefined()
  expect(screen.queryByRole('button', { name: 'Like' })).toBeDefined()
  expect(screen.queryByRole('button', { name: 'Delete' })).toBeNull()

})

test('Renders delete button for logged user who is the creator', () => {
  const blog = {
    title: 'Component testing',
    author: 'John Component',
    url: 'component.com',
    user: { name: 'Jauri' },
    likes: 0,
  }

  const mockHandler = vi.fn()
  const mockAccess = vi.fn().mockReturnValue(true)
  const user = userEvent.setup()

  render(<Blog
    blog={blog}
    handleLike={mockHandler}
    handleDelete={mockHandler}
    handleAccessCheck={mockAccess}
    user={user}
  />)

  expect(screen.getByText('John Component: Component testing')).toBeDefined()
  expect(screen.queryByText('Url: component.com')).toBeDefined()

  expect(screen.getByText('Added by: Jauri')).toBeDefined()
  expect(screen.getByText('Likes: 0')).toBeDefined()
  expect(screen.queryByRole('button', { name: 'Like' })).toBeDefined()
  expect(screen.queryByRole('button', { name: 'Delete' })).toBeDefined()
})

test('clicking like button twice calls handleLike twice', async () => {
  const blog = {
    title: 'Component testing',
    author: 'John Component',
    url: 'component.com',
    user: { name: 'Jauri' },
    likes: 0,
  }
  const mockHandler = vi.fn()
  const mockLikeHandler = vi.fn().mockReturnValue(true)
  const user = userEvent.setup()

  render(<Blog
    blog={blog}
    handleAccessCheck={mockHandler}
    handleLike={mockLikeHandler}
    handleDelete={mockHandler}
    user={user}
  />)

  expect(screen.getByText('John Component: Component testing')).toBeDefined()
  expect(screen.queryByRole('button', { name: 'Like' })).toBeDefined()

  const likeButton = screen.getByRole('button', { name: 'Like' })
  await user.click(likeButton)
  await user.click(likeButton)
  expect(mockLikeHandler.mock.calls).toHaveLength(2)
})

test('<BlogForm /> updates state and calls onSubmit', async () => {
  const user = userEvent.setup()
  const createBlog = vi.fn()

  render(<BlogForm createBlog={createBlog} />)

  const title = screen.getByLabelText('Title')
  const author = screen.getByLabelText('Author')
  const url = screen.getByLabelText('Url')
  const sendButton = screen.getByText('Send')

  await user.type(title, 'testtitle')
  await user.type(author, 'testauthor')
  await user.type(url, 'testurl')
  await user.click(sendButton)

  console.log(createBlog.mock.calls)

  expect(createBlog.mock.calls).toHaveLength(1)
  expect(createBlog.mock.calls[0][0].title).toBe('testtitle')
})
