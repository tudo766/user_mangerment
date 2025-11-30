import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://jsonplaceholder.typicode.com' 

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export async function fetchAPI(endpoint, options = {}) {
  try {
    const response = await axiosInstance({
      url: endpoint,
      ...options,
    })
    return response.data
  } catch (error) {
    console.error('API Error:', error)
    throw error
  }
}

export function get(endpoint) {
  return axiosInstance.get(endpoint).then(response => response.data)
}

export function post(endpoint, data) {
  return axiosInstance.post(endpoint, data).then(response => response.data)
}

export function put(endpoint, data) {
  return axiosInstance.put(endpoint, data).then(response => response.data)
}

export function del(endpoint) {
  return axiosInstance.delete(endpoint).then(response => response.data)
}

export async function fetchUsers() {
  try {
    const response = await axiosInstance.get('/users')
    return response.data
  } catch (error) {
    console.error('Error fetching users:', error)
    throw error
  }
}

export async function fetchUserById(userId) {
  try {
    const response = await axiosInstance.get(`/users/${userId}`)
    return response.data
  } catch (error) {
    console.error(`Error fetching user ${userId}:`, error)
    throw error
  }
}

export async function fetchUserPosts(userId) {
  try {
    const response = await axiosInstance.get(`/posts?userId=${userId}`)
    return response.data
  } catch (error) {
    console.error(`Error fetching posts for user ${userId}:`, error)
    throw error
  }
}

export async function fetchAllPosts() {
  try {
    const response = await axiosInstance.get('/posts')
    return response.data
  } catch (error) {
    console.error('Error fetching all posts:', error)
    throw error
  }
}
