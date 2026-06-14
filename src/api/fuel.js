import api from '../lib/axios'

export const getFuelSupplies   = (params) => api.get('/api/v1/fuel-supplies', { params }).then(r => r.data)
export const getFuelSupply     = (id)     => api.get(`/api/v1/fuel-supplies/${id}`).then(r => r.data)
export const createFuelSupply  = (data)   => api.post('/api/v1/fuel-supplies', data).then(r => r.data)
export const updateFuelSupply  = (id, data) => api.put(`/api/v1/fuel-supplies/${id}`, data).then(r => r.data)
export const deleteFuelSupply  = (id)     => api.delete(`/api/v1/fuel-supplies/${id}`).then(r => r.data)
export const restoreFuelSupply = (id)     => api.post(`/api/v1/fuel-supplies/${id}/restore`).then(r => r.data)
