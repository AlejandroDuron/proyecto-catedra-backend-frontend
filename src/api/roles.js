import api from '../lib/axios'

export const getRoles      = (params) => api.get('/api/v1/roles', { params }).then(r => r.data)
export const getRole       = (id)     => api.get(`/api/v1/roles/${id}`).then(r => r.data)
export const createRole    = (data)   => api.post('/api/v1/roles', data).then(r => r.data)
export const updateRole    = (id, data) => api.put(`/api/v1/roles/${id}`, data).then(r => r.data)
export const deleteRole    = (id)     => api.delete(`/api/v1/roles/${id}`).then(r => r.data)
export const restoreRole   = (id)     => api.post(`/api/v1/roles/${id}/restore`).then(r => r.data)
