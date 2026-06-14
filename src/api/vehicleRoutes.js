import api from '../lib/axios'

export const getVehicleRoutes   = (params) => api.get('/api/v1/vehicle-route', { params }).then(r => r.data)
export const getVehicleRoute    = (id)     => api.get(`/api/v1/vehicle-route/${id}`).then(r => r.data)
export const createVehicleRoute = (data)   => api.post('/api/v1/vehicle-route', data).then(r => r.data)
export const updateVehicleRoute = (id, data) => api.put(`/api/v1/vehicle-route/${id}`, data).then(r => r.data)
export const deleteVehicleRoute = (id)     => api.delete(`/api/v1/vehicle-route/${id}`).then(r => r.data)
export const restoreVehicleRoute = (id)    => api.post(`/api/v1/vehicle-route/${id}/restore`).then(r => r.data)
