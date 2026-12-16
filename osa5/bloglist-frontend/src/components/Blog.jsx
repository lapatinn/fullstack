import { useState } from "react"

const Blog = ({ blog }) => {
  const [hidden, setHidden] = useState(true)

  return (
    <div>
      {hidden && (
        <div>
          {blog.title} <button onClick={() => setHidden(false)}>View</button>
        </div>
      )}

      {!hidden && (
        <div>
          <strong>{blog.title}</strong> <button onClick={() => setHidden(true)}>Hide</button>
          <p>{blog.author}</p>
          <p>
            Url: {blog.url} <br />
            Likes: {blog.likes} <button>Like</button> <br />
            Added by: {blog.user.name}
          </p>
          
        </div>
      )}
    </div>
  )
}

export default Blog