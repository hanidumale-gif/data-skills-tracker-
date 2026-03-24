import axios from 'axios'

const BASE_URL = 'http://localhost:3001'

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' }
})

// Courses
export const getCourses = () => api.get('/courses')
export const getCourse = (id) => api.get(`/courses/${id}`)
export const createCourse = (data) => api.post('/courses', data)
export const updateCourse = (id, data) => api.put(`/courses/${id}`, data)
export const deleteCourse = (id) => api.delete(`/courses/${id}`)

// Users
export const getUsers = () => api.get('/users')
export const getUser = (id) => api.get(`/users/${id}`)
export const updateUser = (id, data) => api.put(`/users/${id}`, data)
export const deleteUser = (id) => api.delete(`/users/${id}`)
export const createUser = (data) => api.post('/users', data)

// Auth helper
export const loginUser = async (email, password) => {
  const res = await api.get(`/users?email=${email}`)
  const user = res.data.find(u => u.email === email && u.password === password)
  if (!user) throw new Error('Invalid credentials')
  return user
}

// Contacts
export const submitContact = (data) => api.post('/contacts', data)
export const getContacts = () => api.get('/contacts')
export const deleteContact = (id) => api.delete(`/contacts/${id}`)

export default api