import api from './api'

export const orderService = {
  create: async (orderData) => {
    const { data } = await api.post('/orders', orderData)
    return data
  },

  getMyOrders: async () => {
    const { data } = await api.get('/orders/my-orders')
    return data
  },

  getById: async (id) => {
    const { data } = await api.get(`/orders/${id}`)
    return data
  },

  // Admin
  getAll: async (params = {}) => {
    const { data } = await api.get('/orders', { params })
    return data
  },

  updateStatus: async (id, status) => {
    const { data } = await api.put(`/orders/${id}/status`, { orderStatus: status })
    return data
  },

  getStats: async () => {
    const { data } = await api.get('/users/admin/dashboard')
    return data
  },
}
