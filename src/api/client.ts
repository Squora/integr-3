import axios from 'axios'
import { authStore } from '@/store/authStore'
import toast from 'react-hot-toast'

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = authStore.getState().token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      authStore.getState().logout()
      toast.error('Сессия истекла. Войдите снова.')
    } else if (error.response?.status === 429) {
      const retryAfter = error.response.headers['retry-after']
      toast.error(`Слишком много запросов. Повторите через ${retryAfter} сек.`)
    } else {
      toast.error(error.response?.data?.error || 'Ошибка сервера')
    }
    return Promise.reject(error)
  }
)

export default api
