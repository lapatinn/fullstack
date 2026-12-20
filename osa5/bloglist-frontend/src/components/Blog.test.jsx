import { render, screen } from '@testing-library/react'
import Blog from './Blog'
import { expect } from 'vitest'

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
    url: 'component.com'
  }

  render(<Blog blog={blog} />)

  const title = screen.getByText('Component testing')
  const url = screen.queryByText('component.com')
  const likes = screen.queryByText('0')

  expect(title).toBeDefined()
  expect(url).toBeNull()
  expect(likes).toBeNull()
})

