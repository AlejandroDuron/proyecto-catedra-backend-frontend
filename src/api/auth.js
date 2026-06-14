import api from '../lib/axios'

export const login = async (credentials) => {
  const { data } = await api.post('/api/v1/login', credentials)
  localStorage.setItem('fc_token', data.access_token)
  localStorage.setItem('fc_user', JSON.stringify(data.user))
  return data
}

export const logout = async () => {
  await api.post('/api/v1/logout')
  localStorage.removeItem('fc_token')
  localStorage.removeItem('fc_user')
}

export const getUser = () => {
  const user = localStorage.getItem('fc_user')
  return user ? JSON.parse(user) : null
}

export const getToken = () => localStorage.getItem('fc_token')

export const isAuthenticated = () => !!getToken()
