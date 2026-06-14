import api from '../lib/axios'

export const getDrivers      = (params) => api.get('/api/v1/drivers', { params }).then(r => r.data)
export const getDriver       = (id)     => api.get(`/api/v1/drivers/${id}`).then(r => r.data)
export const createDriver    = (data)   => api.post('/api/v1/drivers', data).then(r => r.data)
export const updateDriver    = (id, data) => api.put(`/api/v1/drivers/${id}`, data).then(r => r.data)
export const deleteDriver    = (id)     => api.delete(`/api/v1/drivers/${id}`).then(r => r.data)
export const restoreDriver   = (id)     => api.post(`/api/v1/drivers/${id}/restore`).then(r => r.data)
export const assignDriver    = (driverId, vehicleId) => api.post(`/api/v1/drivers/${driverId}/assign`, { vehicle_id: vehicleId }).then(r => r.data)
export const unassignDriver  = (driverId) => api.delete(`/api/v1/drivers/${driverId}/assign`).then(r => r.data)
