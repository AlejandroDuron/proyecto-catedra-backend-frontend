import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getFleets, createFleet, updateFleet, deleteFleet, restoreFleet, assignVehicles, unassignVehicle } from '../api/fleets'

export function useFleets(params) {
  return useQuery({
    queryKey: ['fleets', params],
    queryFn: () => getFleets(params),
  })
}

export function useCreateFleet() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: createFleet,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['fleets'] }),
  })
}

export function useUpdateFleet() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }) => updateFleet(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['fleets'] }),
  })
}

export function useDeleteFleet() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: deleteFleet,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['fleets'] }),
  })
}

export function useRestoreFleet() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: restoreFleet,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['fleets'] }),
  })
}

export function useAssignVehicles() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ fleetId, vehicles }) => assignVehicles(fleetId, vehicles),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['fleets'] }),
  })
}

export function useUnassignVehicle() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ fleetId, vehicleId }) => unassignVehicle(fleetId, vehicleId),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['fleets'] }),
  })
}
