import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    Accept: 'application/json'
  }
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

//  Auth 
export const loginApi = (email: string, password: string) => {
  const fd = new FormData()
  fd.append('email', email)
  fd.append('password', password)
  return api.post('/login', fd)
}

export const registerApi = (data: {
  first_name: string
  last_name: string
  user_name: string
  email: string
  password: string
  password_confirmation: string
  profile_image?: File
}) => {
  const fd = new FormData()
  Object.entries(data).forEach(([key, value]) => {
    if (value !== undefined) fd.append(key, value)
  })
  return api.post('/register', fd)
}

export const logoutApi = () => api.post('/logout')

//  Items 
export const getItemsApi = () => api.get('/items')

export const getItemApi = (id: number | string) => api.get(`/items/${id}`)

export const addItemApi = (name: string, price: string, image: File) => {
  const fd = new FormData()
  fd.append('name', name)
  fd.append('price', price)
  fd.append('image', image)
  return api.post('/items', fd)
}

export const updateItemApi = (id: number | string, name: string, price: string, image?: File) => {
  const fd = new FormData()
  fd.append('name', name)
  fd.append('price', price)
  fd.append('_method', 'PUT')
  if (image) fd.append('image', image)
  return api.post(`/items/${id}`, fd)
}

export const deleteItemApi = (id: number | string) => api.delete(`/items/${id}`)