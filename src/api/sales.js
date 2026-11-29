import api from './client'

function asList(data) {
  return Array.isArray(data) ? data : data.results ?? data
}

export async function listOrders() {
  const { data } = await api.get('/api/sales/orders/')
  return asList(data)
}

export async function listCustomers() {
  const { data } = await api.get('/api/sales/customers/')
  return asList(data)
}
