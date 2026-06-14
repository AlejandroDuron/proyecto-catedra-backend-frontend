import api from '../lib/axios'

export const getMaintenances     = (params) => api.get('/api/v1/maintenances', { params }).then(r => r.data)
export const getMaintenance      = (id)     => api.get(`/api/v1/maintenances/${id}`).then(r => r.data)
export const createMaintenance   = (data)   => api.post('/api/v1/maintenances', data).then(r => r.data)
export const updateMaintenance   = (id, data) => api.put(`/api/v1/maintenances/${id}`, data).then(r => r.data)
export const deleteMaintenance   = (id)     => api.delete(`/api/v1/maintenances/${id}`).then(r => r.data)
