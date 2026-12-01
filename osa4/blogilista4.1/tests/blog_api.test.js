const { test, after, beforeEach } = require('node:test')
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const assert = require('node:assert')
const Blog = require('../models/blog')
const api = supertest(app)

const initialBlogs = [
  {
    title: 'Testing Blogs 1',
    author: 'John "Test" Blog',
    url: 'blogsfortesting.com',
    likes: 10,
  }, 
  {
    title: 'Testing Blogs 2',
    author: 'Joe "Test" Blogger',
    url: 'blogsfortesting.com',
    likes: 100,
  }, 
]

beforeEach(async () => {
  await Blog.deleteMany({})
  let blogObject = new Blog(initialBlogs[0])
  await blogObject.save()
  blogObject = new Blog(initialBlogs[1])
  await blogObject.save()
})

test('Blogs are returned as json', async () => {
  await api
    .get('/api/blogs')
    .expect(200)
    .expect('Content-Type', /application\/json/)

})

test('All blogs are returned', async () => {
  const response = await api.get('/api/blogs')
  assert.strictEqual(response.body.length, initialBlogs.length)
})

test('A specific blog is within the returned blogs', async () => {
  const response = await api.get('/api/blogs')
  const contents = response.body.map(b => b.title)
  assert.strictEqual(contents.includes('Testing Blogs 1'), true)
})

test('The id-field of blogs is named id, not _id', async () => {
  const response = await api.get('/api/blogs')
  response.body.map(b => Object.keys(b)).forEach(blog => {
    assert.strictEqual(blog.includes('id'), true)
    assert.strictEqual(blog.includes('_id'), false)
  })
})

after(async () => {
  await mongoose.connection.close()
})