import { useState } from 'react'
import { TextField, Button } from '@mui/material'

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
          <TextField
            label='Blog title'
            value={blogTitle}
            onChange={event => setBlogTitle(event.target.value)}
            style={{ marginTop: 10 }}
          /> <br />
          <TextField
            label='Blog author'
            value={blogAuthor}
            onChange={event => setBlogAuthor(event.target.value)}
            style={{ marginTop: 10 }}
          /> <br />
          <TextField
            label='Blog url'
            value={blogUrl}
            onChange={event => setBlogUrl(event.target.value)}
            style={{ marginTop: 10 }}
          />
        </div>
        <div>
          <br />
          <Button type='submit' variant='contained' style={{ marginTop: 10 }} >Send</Button>
        </div>
      </form>
    </div>
  )
}

export default BlogForm