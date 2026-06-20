import { createContext, useCallback, useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { authService } from '../services/authService'

export const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('aimor_user')
      return stored ? JSON.parse(stored) : null
    } catch {
      return null
    }
  })
  const [loading, setLoading] = useState(false)
  const [initializing, setInitializing] = useState(true)

  // Validate stored token on mount
  useEffect(() => {
    const token = localStorage.getItem('aimor_token')
    if (token && user) {
      authService
        .getProfile()
        .then((data) => {
          const profile = data.data || (data.user || data)
          setUser(profile)
          localStorage.setItem('aimor_user', JSON.stringify(profile))
        })
        .catch(() => {
          localStorage.removeItem('aimor_token')
          localStorage.removeItem('aimor_user')
          setUser(null)
        })
        .finally(() => setInitializing(false))
    } else {
      setInitializing(false)
    }
  }, [])

  const login = useCallback(async (email, password) => {
    setLoading(true)
    try {
      const data = await authService.login(email, password)
      const token = data.data?.token || data.token
      const userObj = data.data || data.user
      localStorage.setItem('aimor_token', token)
      localStorage.setItem('aimor_user', JSON.stringify(userObj))
      setUser(userObj)
      toast.success('Welcome back!')
      return { success: true, user: userObj }
    } catch (err) {
      const message = err.response?.data?.message || 'Login failed'
      toast.error(message)
      return { success: false, message }
    } finally {
      setLoading(false)
    }
  }, [])

  const register = useCallback(async (userData) => {
    setLoading(true)
    try {
      const data = await authService.register(userData)
      const token = data.data?.token || data.token
      const userObj = data.data || data.user
      localStorage.setItem('aimor_token', token)
      localStorage.setItem('aimor_user', JSON.stringify(userObj))
      setUser(userObj)
      toast.success('Account created successfully!')
      return { success: true }
    } catch (err) {
      const message = err.response?.data?.message || 'Registration failed'
      toast.error(message)
      return { success: false, message }
    } finally {
      setLoading(false)
    }
  }, [])

  const logout = useCallback(async () => {
    await authService.logout()
    localStorage.removeItem('aimor_token')
    localStorage.removeItem('aimor_user')
    setUser(null)
    toast.success('Logged out')
  }, [])

  const updateUser = useCallback((updatedUser) => {
    setUser(updatedUser)
    localStorage.setItem('aimor_user', JSON.stringify(updatedUser))
  }, [])

  const isAdmin = user?.role === 'admin'

  return (
    <AuthContext.Provider
      value={{ user, loading, initializing, login, register, logout, updateUser, isAdmin }}
    >
      {children}
    </AuthContext.Provider>
  )
}
