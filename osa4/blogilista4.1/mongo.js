const mongoose = require('mongoose')
const Blog = require('./models/blog')

if (process.argv.length < 3) {
  console.log('give password as argument')
  process.exit(1)
}

if (process.argv.length === 3) {
  const password = process.argv[2]
  const url = `mongodb+srv://fullstack_lauri:${password}@fullstackcluster.t4pilfv.mongodb.net/test_blog`

  mongoose.set('strictQuery', false)
  mongoose.connect(url, { family: 4 })

  Blog.find({}).then(result => {
    console.log('\ntest_blog:')
    result.forEach(blog => {
      console.log(`${blog.title}, ${blog.author}, ${blog.url}, ${blog.likes}`)
    })
    mongoose.connection.close()
  })
}

if (process.argv.length === 7) {
  const password = process.argv[2]
  const input_title = process.argv[3]
  const input_author = process.argv[4]
  const input_url = process.argv[5]
  const input_likes = process.argv[6]
  const url = `mongodb+srv://fullstack_lauri:${password}@fullstackcluster.t4pilfv.mongodb.net/test_blog`

  mongoose.set('strictQuery', false)
  mongoose.connect(url, { family: 4 })

  const blog = new Blog({
    title: input_title,
    author: input_author,
    url: input_url,
    likes: input_likes,
  })

  blog.save().then(() => {
    console.log(`Blog ${input_title} saved!`)
    mongoose.connection.close()
  })
}
