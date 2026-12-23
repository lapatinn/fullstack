import { useState } from 'react'

const BlogForm = ({ createBlog }) => {
  const [blogTitle, setBlogTitle] = useState('')
  const [blogAuthor, setBlogAuthor] = useState('')
  const [blogUrl, setBlogUrl] = useState('')

  const addBlog = (event) => {
    event.preventDefault()
    createBlog({
      title: blogTitle,
      author: blogAuthor,
      url: blogUrl
    })
    setBlogTitle('')
    setBlogAuthor('')
    setBlogUrl('')
  }

  return (
    <div>
      <h2>Add blog</h2>
      <form onSubmit={addBlog}>
        <div>
          <div>
            <label>
              Title
              <input
                type='text'
                value={blogTitle}
                onChange={event => setBlogTitle(event.target.value)}
              />
            </label>
          </div>
          <div>
            <label>
              Author
              <input
                type="text"
                value={blogAuthor}
                onChange={event => setBlogAuthor(event.target.value)}
              />
            </label>
          </div>
          <div>
            <label>
              Url
              <input
                type="text"
                value={blogUrl}
                onChange={event => setBlogUrl(event.target.value)}
              />
            </label>
          </div>
        </div>
        <div>
          <br />
          <button type='submit'>Send</button>
        </div>
      </form>
    </div>
  )
}

export default BlogForm