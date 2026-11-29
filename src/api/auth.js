import api from './client'

export async function login(email, password) {
  const { data } = await api.post('/api/users/users/login/', {
    email,
    password,
  })
  return data
}

export async function getProfile() {
  const { data } = await api.get('/api/users/users/profile/')
  return data
}

export async function logout(refreshToken) {
  try {
    await api.post('/api/users/users/logout/', {
      refresh_token: refreshToken,
    })
  } catch {
    // si falla en el server igual cerramos local
  }
}
