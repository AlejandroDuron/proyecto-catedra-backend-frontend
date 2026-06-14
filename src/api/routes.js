import api from '../lib/axios'

export const getRoutes      = (params) => api.get('/api/v1/routes', { params }).then(r => r.data)
export const getRoute       = (id)     => api.get(`/api/v1/routes/${id}`).then(r => r.data)
export const createRoute    = (data)   => api.post('/api/v1/routes', data).then(r => r.data)
export const updateRoute    = (id, data) => api.put(`/api/v1/routes/${id}`, data).then(r => r.data)
export const deleteRoute    = (id)     => api.delete(`/api/v1/routes/${id}`).then(r => r.data)
export const restoreRoute   = (id)     => api.post(`/api/v1/routes/${id}/restore`).then(r => r.data)
