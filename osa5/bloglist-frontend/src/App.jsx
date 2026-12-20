import { useState, useEffect } from 'react'

import Blog from './components/Blog'
import BlogForm from './components/BlogForm'
import Notification from './components/Notification'
import LoginForm from './components/Login'

import blogService from './services/blogs'
import loginService from './services/login'


const App = () => {
  const [blogs, setBlogs] = useState([])
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)
  const [loginVisible, setLoginVisible] = useState(null)
  const [blogFormVisible, setBlogFormVisible] = useState(null)
  const [errorMessage, setErrorMessage] = useState(null)

  useEffect(() => {
    blogService.getAll().then(blogs =>
      setBlogs(blogs)
    )
  }, [])

  useEffect(() => {
    const loggedBloggerJSON = window.localStorage.getItem('loggedBlogger')
    if (loggedBloggerJSON) {
      const user = JSON.parse(loggedBloggerJSON)
      setUser(user)
      blogService.setToken(user.token)
    }
  }, [])

  const handleLogin = async event => {
    event.preventDefault()
    console.log('logging in with: ', username, password)

    try {
      const user = await loginService.login({ username, password })
      window.localStorage.setItem(
        'loggedBlogger', JSON.stringify(user)
      )
      blogService.setToken(user.token)
      setUser(user)
      setUsername('')
      setPassword('')
      setErrorMessage('Login successful!')
      setTimeout(() => {
        setErrorMessage(null)
      }, 4000)
    } catch {
      setErrorMessage('Wrong credentials!')
      setTimeout(() => {
        setErrorMessage(null)
      }, 4000)
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBlogger')
    blogService.setToken(null)
    setUser(null)
  }

  const handleLike = async blog => {
    const updated = await blogService.likeBlog(blog)
    setBlogs(blogs.map(b => b.id === blog.id ? { ...updated, user: blog.user } : b))
  }

  const handleDelete = async blog => {
    if (window.confirm('Confirm delete?')) {
      try {
        await blogService.deleteBlog(blog)
        const res = await blogService.getAll()
        setBlogs(res)
      } catch {
        setErrorMessage('Error deleting blog!')
        setTimeout(() => {
          setErrorMessage(null)
        }, 4000)
      }
    }
  }

  const handleAccessCheck = (blog) => {
    if (!(blog.user.id === user.id)) {
      return false
    } else return true
  }

  const loginForm = () => {
    const hideWhenVisible = { display: loginVisible ? 'none' : '' }
    const showWhenVisible = { display: loginVisible ? '' : 'none' }

    return (
      <div>
        <div style={hideWhenVisible}>
          <button onClick={() => setLoginVisible(true)}>Log in</button>
        </div>
        <div style={showWhenVisible}>
          <LoginForm
            username={username}
            password={password}
            handleUsernameChange={({ target }) => setUsername(target.value)}
            handlePasswordChange={({ target }) => setPassword(target.value)}
            handleSubmit={handleLogin}
          />
          <br />
          <button onClick={() => setLoginVisible(false)}>Cancel</button>
        </div>
      </div>
    )
  }

  const createBlog = (blogObject) => {
    blogService.create(blogObject)
      .then(returnedBlog => {
        setBlogs(blogs.concat(returnedBlog))
      })

    setErrorMessage(`Blog '${blogObject.title}' added!`)
    setTimeout(() => {
      setErrorMessage(null)
    }, 4000)
  }

  const blogForm = () => {
    const hideWhenVisible = { display: blogFormVisible ? 'none' : '' }
    const showWhenVisible = { display: blogFormVisible ? '' : 'none' }

    return (
      <div>
        <div style={hideWhenVisible}>
          <button onClick={() => setBlogFormVisible(true)}>Add blog</button>
        </div>
        <div style={showWhenVisible} >
          <BlogForm createBlog={createBlog} />
          <br />
          <button onClick={() => setBlogFormVisible(false)}>Cancel</button>
        </div>
      </div>
    )
  }

  const showBlogs = () => {
    return (
      <div>
        <h2>Blogs</h2>
        {blogs.sort((a, b) => b.likes - a.likes).map(blog =>
          <Blog key={blog.id} blog={blog}
            handleLike={handleLike}
            handleDelete={handleDelete}
            handleAccessCheck={handleAccessCheck}
          />
        )}
      </div>
    )
  }
  return (
    <div>
      <h1>The blog site</h1>
      <Notification message={errorMessage} />
      {!user && loginForm()}
      {user && (
        <div>
          <p>
            Logged in as {user.name} {' '}
            <button onClick={handleLogout}>Log out</button>
          </p>
          {showBlogs()}
          <h2>Add blog</h2>
          {blogForm()}
        </div>
      )}
    </div>
  )
}

export default App