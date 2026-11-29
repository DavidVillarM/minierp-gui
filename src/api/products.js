import api from './client'

export async function listProducts() {
  const { data } = await api.get('/api/inventory/products/')
  return Array.isArray(data) ? data : data.results ?? data
}

export async function getProduct(id) {
  const { data } = await api.get(`/api/inventory/products/${id}/`)
  return data
}

export async function createProduct(payload) {
  const { data } = await api.post('/api/inventory/products/', payload)
  return data
}

export async function updateProduct(id, payload) {
  const { data } = await api.put(`/api/inventory/products/${id}/`, payload)
  return data
}

export async function deleteProduct(id) {
  await api.delete(`/api/inventory/products/${id}/`)
}

export async function listCategories() {
  const { data } = await api.get('/api/inventory/categories/')
  return Array.isArray(data) ? data : data.results ?? data
}
