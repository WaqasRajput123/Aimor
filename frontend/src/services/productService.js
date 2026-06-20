import api from './api'

export const productService = {
  getAll: async (params = {}) => {
    const { data } = await api.get('/products', { params })
    return data
  },

  getById: async (id) => {
    const { data } = await api.get(`/products/${id}`)
    return data
  },

  getFeatured: async () => {
    const { data } = await api.get('/products/featured')
    return data
  },

  getNewArrivals: async () => {
    const { data } = await api.get('/products/new-arrivals')
    return data
  },

  create: async (productData) => {
    const { data } = await api.post('/products', productData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return data
  },

  update: async (id, productData) => {
    const { data } = await api.put(`/products/${id}`, productData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return data
  },

  delete: async (id) => {
    const { data } = await api.delete(`/products/${id}`)
    return data
  },

  addReview: async (id, reviewData) => {
    const { data } = await api.post(`/products/${id}/reviews`, reviewData)
    return data
  },
}
