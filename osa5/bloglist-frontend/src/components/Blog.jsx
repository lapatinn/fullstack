import { useState } from "react"

const Blog = ({ blog, handleLike, handleDelete, handleAccessCheck }) => {
  const [hidden, setHidden] = useState(true)
  const blogStyle = {
    paddingTop: 5,
    paddingBottom: 5,
    paddingLeft: 5,
    border: 'solid',
    borderWidth: 1.5,
    marginBottom: 5
  }

  return (
    <div>
      {hidden && (
        <div style={blogStyle}>
          {blog.title} <button onClick={() => setHidden(false)}>View</button>
        </div>
      )}

      {!hidden && (
        <div style={blogStyle}>
          <strong>{blog.title}</strong> <button onClick={() => setHidden(true)}>Hide</button>
          <p>{blog.author}</p>
          <p>
            Url: {blog.url} <br />
            Likes: {blog.likes} <button onClick={() => handleLike(blog)} >Like</button> <br />
            Added by: {blog.user.name}
          </p>
          
          {handleAccessCheck(blog) && (<p><button onClick={() => handleDelete(blog)}>Delete</button></p>)}
          
        </div>
      )}
    </div>
  )
}

export default Blog