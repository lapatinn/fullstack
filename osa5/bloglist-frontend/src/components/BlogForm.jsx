const BlogForm = ({
  handleSubmit,
  handleTitleChange,
  handleAuthorChange,
  handleUrlChange,
  blogTitle,
  blogAuthor,
  blogUrl
}) => {
  return (
    <div>
     <form onSubmit={handleSubmit}>
        <div>
          <div>
            <label>
              Title
              <input
                type='text'
                value={blogTitle}
                onChange={handleTitleChange}
              />
            </label>
          </div>
          <div>
            <label>
              Author
              <input
                type="text"
                value={blogAuthor}
                onChange={handleAuthorChange}
              />
            </label>
          </div>
          <div>
            <label>
              Url
              <input
                type="text"
                value={blogUrl}
                onChange={handleUrlChange}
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