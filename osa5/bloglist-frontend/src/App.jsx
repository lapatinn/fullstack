import { useState, useEffect } from 'react'
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useNavigate,
  useMatch,
} from 'react-router-dom'

import BlogForm from './components/BlogForm'
import Notification from './components/Notification'
import LoginForm from './components/Login'
import BlogList from './components/BlogList'

import blogService from './services/blogs'
import loginService from './services/login'
import Blog from './components/Blog'


const App = () => {
  const [blogs, setBlogs] = useState([])
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)
  const [blogFormVisible, setBlogFormVisible] = useState(null)
  const [errorMessage, setErrorMessage] = useState(null)
  const navigate = useNavigate()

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
      navigate('/')
      setErrorMessage('Login successful!')
      setTimeout(() => {
        setErrorMessage(null)
      }, 5000)
    } catch {
      setErrorMessage('Wrong credentials!')
      setTimeout(() => {
        setErrorMessage(null)
      }, 5000)
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBlogger')
    blogService.setToken(null)
    setUser(null)
  }

  const handleLike = async blog => {
    if (user) {
      const updated = await blogService.likeBlog(blog)
      setBlogs(blogs.map(b => b.id === blog.id ? { ...updated, user: blog.user } : b))
    } else {
      setErrorMessage('Log in to like blogs!')
      setTimeout(() => {
        setErrorMessage(null)
      }, 5000)
    }
  }

  const handleDelete = async blog => {
    if (window.confirm('Confirm delete?')) {
      try {
        await blogService.deleteBlog(blog)
        const res = await blogService.getAll()
        setBlogs(res)

        navigate('/')

        setErrorMessage(`Blog '${blog.title}' deleted!`)
        setTimeout(() => {
          setErrorMessage(null)
        }, 5000)

      } catch {
        setErrorMessage('Error deleting blog!')
        setTimeout(() => {
          setErrorMessage(null)
        }, 5000)
      }
    }
  }

  const handleAccessCheck = blog => user !== null && blog.user?.id === user.id

  const createBlog = (blogObject) => {
    blogService.create(blogObject)
      .then(returnedBlog => {
        setBlogs(blogs.concat(returnedBlog))
      })
    
    navigate('/')

    setErrorMessage(`Blog '${blogObject.title}' added!`)
    setTimeout(() => {
      setErrorMessage(null)
    }, 5000)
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

  const padding = {
    padding: 5
  }

  const match = useMatch('/blog/:id')
  const blog = match
    ? blogs.find(b => b.id === match.params.id)
    : null

  return (
    <div>
      <div>
        <Link style={padding} to='/'>blogs</Link>
        {user
          ? <Link style={padding} to='/add_blog'>Add blog</Link>
          : null}
        {user
          ? <button onClick={handleLogout}>Log out</button>
          : <Link style={padding} to='/login'>Log in</Link>}
      </div>

      <div>
        <br />
        <Notification message={errorMessage} />
      </div>

      <Routes>
        <Route path='/' element={
          <BlogList
            blogs={blogs}
            handleLike={handleLike}
            handleDelete={handleDelete}
            handleAccessCheck={handleAccessCheck} />
        } />

        <Route path='/login' element={<LoginForm
          username={username}
          password={password}
          handleUsernameChange={({ target }) => setUsername(target.value)}
          handlePasswordChange={({ target }) => setPassword(target.value)}
          handleSubmit={handleLogin}
        />} />

        <Route path='/blog/:id' element={
          <Blog
            user={user}
            blog={blog}
            handleLike={handleLike}
            handleDelete={handleDelete}
            handleAccessCheck={handleAccessCheck}
          />
        } />

        <Route path='/add_blog' element={
          <BlogForm createBlog={createBlog} />
        } />

      </Routes>

    </div>
  )
}

export default App