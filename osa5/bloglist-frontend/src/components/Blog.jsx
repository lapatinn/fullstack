import { Button, Typography, Link } from '@mui/material'

const Blog = ({ blog, handleLike, handleDelete, handleAccessCheck, user }) => {
  if (!blog) {
    return null
  }

  return (
    <div>
      <h2>{blog.author}: {blog.title}</h2>

      <Typography style={{ marginTop: 10 }}>
        Url: <Link href={blog.url}>{blog.url}</Link>
      </Typography>

      <Typography style={{ marginTop: 10 }}>
        Likes: {blog.likes}
      </Typography>

      <Typography style={{ marginTop: 10 }}>
        Added by: {blog.user.name}
      </Typography>

      {user && (
        <Button
          variant='contained'
          onClick={() => handleLike(blog)}
          style={{ marginTop: 10, marginRight: 10 }}
        >
          Like
        </Button>
      )}

      {handleAccessCheck(blog) && (
        <Button
          variant='outlined'
          color='error'
          onClick={() => handleDelete(blog)}
          style={{ marginTop: 10 }}
        >
          Delete
        </Button>
      )}
    </div>
  )
}

export default Blog