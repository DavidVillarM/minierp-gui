import api from './client'

export async function listCategories() {
  const { data } = await api.get('/api/inventory/categories/')
  return Array.isArray(data) ? data : data.results ?? data
}
