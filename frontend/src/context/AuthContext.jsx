import { createContext, useContext, useState, useEffect } from 'react'
import { api } from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(localStorage.getItem('token'))
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (token) {
      api.auth.me()
        .then(data => {
          if (data.success) setUser(data.user)
          else { localStorage.removeItem('token'); setToken(null) }
        })
        .catch(() => { localStorage.removeItem('token'); setToken(null) })
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [token])

  const login = async (email, password) => {
    try {
      const data = await api.auth.login(email, password)
      if (data.success) {
        localStorage.setItem('token', data.token)
        setToken(data.token)
        setUser(data.user)
      }
      return data
    } catch {
      return { success: false, message: 'Erreur de connexion au serveur' }
    }
  }

  const register = async (userData) => {
    try {
      const data = await api.auth.register(userData)
      if (data.success) {
        localStorage.setItem('token', data.token)
        setToken(data.token)
        setUser(data.user)
      }
      return data
    } catch {
      return { success: false, message: 'Erreur de connexion au serveur' }
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    setToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
