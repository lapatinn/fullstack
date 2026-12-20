const { test, after, beforeEach, describe } = require('node:test')
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const assert = require('node:assert')
const Blog = require('../models/blog')
const api = supertest(app)
const bcrypt = require('bcrypt')
const User = require('../models/user')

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

const blogPost = {
  title: 'POSTING blogs',
  author: 'John POST',
  url: 'postingblogs.com',
  likes: 67
}

const validUser = {
  username: 'root',
  password: 'sekret'
}

beforeEach(async () => {
  await Blog.deleteMany({})
  await User.deleteMany({})

  const passwordHash = await bcrypt.hash(validUser.password, 10)
  const user = await new User({ username: validUser.username, passwordHash, name: 'Root'}).save()

  const loginResponse = await api
    .post('/api/login')
    .send(validUser)
    .expect(200)
  token = loginResponse.body.token

  for (const blog of initialBlogs) {
    console.log('bout to save blog with user:', user._id)
    const saved = await new Blog({ ...blog, user: user._id }).save()
    console.log('saved blog with:', saved.user)
    user.blogs = user.blogs.concat(saved._id)
  }

  await user.save()
  console.log('conn:', mongoose.Collection.name, mongoose.connection.host)
  console.log('db collection:', Blog.collection.name)
  console.log('db name:', mongoose.connection.db.databaseName)
})

describe('GET-method and data integrity', () => {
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
})

describe('POST-method', () => {
  test('Posting a blog increases amount of blogs by one', async () => {
    await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${token}`)
      .send(blogPost)
      .expect(201)
      .expect('Content-type', /application\/json/)

    const response = await api.get('/api/blogs')
    const blogTitles = response.body.map(b => b.title)

    assert.strictEqual(response.body.length, initialBlogs.length + 1)
    assert.strictEqual(blogTitles.includes(blogPost.title), true)
  })

  test('Posting a blog with no likes sets likes to 0', async () => {
    const blogPostNoLikes = {
      title: 'POSTING blogs',
      author: 'John POST',
      url: 'postingblogs.com',
    }

    await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${token}`)
      .send(blogPostNoLikes)
      .expect(201)
      .expect('Content-type', /application\/json/)

    const response = await api.get('/api/blogs')

    assert.strictEqual(response.body.at(-1)['likes'], 0)
  })
})

describe('POST data integrity', () => {
  test('Posting a blog with missing title returns 400', async () => {
    const blogPostNoTitle = {
      author: 'John Notitle',
      url: 'idontliketitles.com',
    }

    await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${token}`)
      .send(blogPostNoTitle)
      .expect(400)

    const response = await api.get('/api/blogs')

    assert.strictEqual(response.body.length, initialBlogs.length)

  })

  test('Posting a blog with missing url returns 400', async () => {
    const blogPostNoUrl = {
      title: 'Not including urls in blogs',
      author: 'John Notitle',
    }

    await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${token}`)
      .send(blogPostNoUrl)
      .expect(400)

    const response = await api.get('/api/blogs')

    assert.strictEqual(response.body.length, initialBlogs.length)

  })

  test('Posting a blog with missing title and url returns 400', async () => {
    const blogPostNoTitleNoUrl = {
      author: 'John Notitle',
    }

    await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${token}`)
      .send(blogPostNoTitleNoUrl)
      .expect(400)

    const response = await api.get('/api/blogs')

    assert.strictEqual(response.body.length, initialBlogs.length)

  })
})

describe('Deleting blogs', () => {
  test('Deleting a blog returns 204 and deletes the specified blog', async () => {
    const responseBefore = await api.get('/api/blogs')
    const blogToDelete = responseBefore.body[0]
    const idToDelete = blogToDelete.id

    await api
      .delete(`/api/blogs/${idToDelete}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(204)

    const responseAfter = await api.get('/api/blogs')
    idsAfter = responseAfter.body.map(b => b.id)

    assert(!idsAfter.includes(idToDelete))
    assert.strictEqual(responseAfter.body.length, responseBefore.body.length - 1)
  })

  test('Deleting without token returns 401', async () => {
    const responseBefore = await api.get('/api/blogs')
    const blogToDelete = responseBefore.body[0]

    await api
      .delete(`/api/blogs/${blogToDelete.id}`)
      .expect(401)

    const responseAfter = await api.get('/api/blogs')
    assert.strictEqual(responseAfter.body.length, responseBefore.body.length)
  })

  test('Deleting another user\'s blog returns 401', async () => {
    const passwordHash = await bcrypt.hash('salasana', 10)

    const otherUser = await new User({ username: 'other', passwordHash }).save()
    const otherBlog = await new Blog({
      title: 'Other blog',
      author: 'Not you',
      url: 'other.com',
      likes: 1,
      user: otherUser._id
    }).save()

    await api
      .delete(`/api/blogs/${otherBlog.id}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(401)

    const response = await api.get('/api/blogs')
    assert.strictEqual(response.body.length, initialBlogs.length + 1)
  })

  test('Deleting a nonexistent id returns 404', async () => {
    const responseBefore = await api.get('/api/blogs')
    const idToDelete = '6afb60e2981e4b20ffacd0a3'

    await api
      .delete(`/api/blogs/${idToDelete}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(404)

    const responseAfter = await api.get('/api/blogs')
    idsAfter = responseAfter.body.map(b => b.id)

    assert(!idsAfter.includes(idToDelete))
    assert.strictEqual(responseAfter.body.length, responseBefore.body.length)
  })
})

describe('Updating blogs', () => {
  test('The likes of a blog can be updated', async () => {
    const responseBefore = await api.get('/api/blogs')
    const blogToUpdate = responseBefore.body[0]
    const idToUpdate = blogToUpdate.id
    const likesBefore = blogToUpdate.likes

    await api
      .put(`/api/blogs/${idToUpdate}`)
      .send({ likes: blogToUpdate.likes + 20 })
      .expect('Content-type', /application\/json/)

    const responseAfter = await api.get('/api/blogs')
    const likesAfter = responseAfter.body[0].likes

    assert.strictEqual((likesAfter === likesBefore + 20), true)
  })

  test('Updating a nonexistent id returns 404', async () => {
    const responseBefore = await api.get('/api/blogs')
    const blogToUpdate = responseBefore.body[0]
    const likesBefore = blogToUpdate.likes

    await api
      .put(`/api/blogs/6afb60e2981e4b20ffacd0a3`)
      .send({ likes: blogToUpdate.likes + 20 })
      .expect(404)

    const responseAfter = await api.get('/api/blogs')
    const likesAfter = responseAfter.body[0].likes
    assert.strictEqual((likesBefore === likesAfter), true)
  })
})

after(async () => {
  await mongoose.connection.close()
})