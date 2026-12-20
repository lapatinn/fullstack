import axios from 'axios'
const baseUrl = '/api/blogs'

let token = null

const setToken = newToken => {
  token = newToken ? `Bearer ${newToken}` : null
}

const getAll = () => {
  const request = axios.get(baseUrl)
  return request.then(response => response.data)
}

const create = async newObject => {
  const config = token ? {
    headers: { Authorization: token }
  } : {}
  const response = await axios.post(baseUrl, newObject, config)
  return response.data
}

const likeBlog = async blogObject => {
  const url = `${baseUrl}/${blogObject.id}`
  const likes = {
    likes: blogObject.likes + 1
  }
  const response = await axios.put(url, likes)
  return response.data
}

const deleteBlog = async blogObject => {
  const config = token ? {
    headers: { Authorization: token }
  }: {}

  const url = `${baseUrl}/${blogObject.id}`
  const response = await axios.delete(url, config)
  return response.data
}

export default { getAll, setToken, create, likeBlog, deleteBlog }