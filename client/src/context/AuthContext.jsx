import { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'

const AuthContext = createContext(null)

const API = axios.create({ baseURL: 'http://localhost:5000/api' })

API.interceptors.request.use(config => {
  const token = localStorage.getItem('kam_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('kam_token')
    const savedUser = localStorage.getItem('kam_user')
    if (token && savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    const { data } = await API.post('/auth/login', { email, password })
    localStorage.setItem('kam_token', data.token)
    localStorage.setItem('kam_user', JSON.stringify(data.user))
    setUser(data.user)
    return data
  }

  const register = async (name, email, password) => {
    const { data } = await API.post('/auth/register', { name, email, password })
    localStorage.setItem('kam_token', data.token)
    localStorage.setItem('kam_user', JSON.stringify(data.user))
    setUser(data.user)
    return data
  }

  const logout = () => {
    localStorage.removeItem('kam_token')
    localStorage.removeItem('kam_user')
    setUser(null)
  }

  const askKAM = async (question, subject, history = []) => {
    const { data } = await API.post('/chat/ask', { question, subject, history })
    return data
  }

  const getTopics = async () => {
    const { data } = await API.get('/subjects')
    return data
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, askKAM, getTopics }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
