import api from './api'

export const authService = {
  login: async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password })
    return data
  },

  register: async (userData) => {
    const { data } = await api.post('/auth/register', userData)
    return data
  },

  logout: async () => {
    try {
      await api.post('/auth/logout')
    } catch (_) {
      // Fail silently — we clear storage regardless
    }
  },

  getProfile: async () => {
    const { data } = await api.get('/auth/me')
    return data
  },

  updateProfile: async (profileData) => {
    const { data } = await api.put('/auth/me', profileData)
    return data
  },

  changePassword: async (passwordData) => {
    const { data } = await api.put('/auth/change-password', passwordData)
    return data
  },
}
