import api from '../lib/axios'

export const getVehicles   = (params) => api.get('/api/v1/vehicles', { params }).then(r => r.data)
export const getVehicle    = (id)     => api.get(`/api/v1/vehicles/${id}`).then(r => r.data)
export const createVehicle = (data)   => api.post('/api/v1/vehicles', data).then(r => r.data)
export const updateVehicle = (id, data) => api.put(`/api/v1/vehicles/${id}`, data).then(r => r.data)
export const deleteVehicle = (id)     => api.delete(`/api/v1/vehicles/${id}`).then(r => r.data)
export const restoreVehicle = (id)    => api.post(`/api/v1/vehicles/${id}/restore`).then(r => r.data)
