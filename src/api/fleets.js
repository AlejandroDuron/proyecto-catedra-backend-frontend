import api from '../lib/axios'

export const getFleets      = (params) => api.get('/api/v1/fleets', { params }).then(r => r.data)
export const getFleet       = (id)     => api.get(`/api/v1/fleets/${id}`).then(r => r.data)
export const createFleet    = (data)   => api.post('/api/v1/fleets', data).then(r => r.data)
export const updateFleet    = (id, data) => api.put(`/api/v1/fleets/${id}`, data).then(r => r.data)
export const deleteFleet    = (id)     => api.delete(`/api/v1/fleets/${id}`).then(r => r.data)
export const restoreFleet   = (id)     => api.post(`/api/v1/fleets/${id}/restore`).then(r => r.data)
export const assignVehicles = (fleetId, vehicles) => api.post(`/api/v1/fleets/${fleetId}/vehicles`, { vehicles }).then(r => r.data)
export const unassignVehicle = (fleetId, vehicleId) => api.delete(`/api/v1/fleets/${fleetId}/vehicles/${vehicleId}`).then(r => r.data)
