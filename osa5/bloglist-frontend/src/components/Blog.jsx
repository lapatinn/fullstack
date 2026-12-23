
const Blog = ({ blog, handleLike, handleDelete, handleAccessCheck, user }) => {
  const blogStyle = {
    paddingTop: 5,
    paddingBottom: 5,
    paddingLeft: 5,
    marginBottom: 5
  }

  if(!blog) {
    return null
  }

  return (
    <div>
      <div style={blogStyle}>
        <h2>{blog.author}: {blog.title}</h2>

          <p>Url: <a href={`${blog.url}`}>{blog.url}</a></p>
          <p>Likes: {blog.likes} {user && (<button onClick={() => handleLike(blog)} >Like</button>)}</p>
          <p>Added by: {blog.user.name}</p>

        {handleAccessCheck(blog) && (<p><button onClick={() => handleDelete(blog)}>Delete</button></p>)}

      </div>
    </div>
  )
}

export default Blog