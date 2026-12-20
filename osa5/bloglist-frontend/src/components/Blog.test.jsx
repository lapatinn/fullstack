import { render, screen } from '@testing-library/react'
import { expect } from 'vitest'
import userEvent from '@testing-library/user-event'
import Blog from './Blog'


test('renders blog title', () => {
  const blog = {
    title: 'Component testing',
    author: 'John Component',
    url: 'component.com'
  }

  render(<Blog blog={blog} />)

  const element = screen.getByText('Component testing')
  expect(element).toBeDefined()
})

test('does not render blog likes or url', () => {
  const blog = {
    title: 'Component testing',
    author: 'John Component',
    url: 'component.com',
  }

  render(<Blog blog={blog} />)

  const title = screen.getByText('Component testing')
  const url = screen.queryByText('component.com')
  const likes = screen.queryByText('0')

  expect(title).toBeDefined()
  expect(url).toBeNull()
  expect(likes).toBeNull()
})

test('clicking button shows author, url, likes', async () => {
  const blog = {
    title: 'Component testing',
    author: 'John Component',
    url: 'component.com',
    user: { name: 'Jauri' },
    likes: 0,
  }
  const mockHandler = vi.fn()

  render(<Blog blog={blog} handleAccessCheck={mockHandler} />)

  const user = userEvent.setup()

  const button = screen.getByText('View')
  await user.click(button)

  const title = screen.getByText('Component testing', { exact: false })
  const url = screen.getByText('component.com', { exact: false })
  const likes = screen.getByText('0', { exact: false })

  expect(title).toBeDefined()
  expect(url).toBeDefined()
  expect(likes).toBeDefined()
  expect(mockHandler.mock.calls).toHaveLength(1)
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
  const mockLikeHandler = vi.fn()

  render(<Blog blog={blog} handleAccessCheck={mockHandler} handleLike={mockLikeHandler} />)

  const user = userEvent.setup()

  const button = screen.getByText('View')
  await user.click(button)

  const title = screen.getByText('Component testing', { exact: false })
  const url = screen.getByText('component.com', { exact: false })
  const likes = screen.getByText('0', { exact: false })

  const likeButton = screen.getByText('Like')
  await user.click(likeButton)
  await user.click(likeButton)
  expect(mockHandler.mock.calls).toHaveLength(1)
  expect(mockLikeHandler.mock.calls).toHaveLength(2)
})
