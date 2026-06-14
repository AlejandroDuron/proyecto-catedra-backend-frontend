import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getVehicleRoutes, createVehicleRoute, updateVehicleRoute, deleteVehicleRoute, restoreVehicleRoute } from '../api/vehicleRoutes'

export function useVehicleRoutes(params) {
  return useQuery({
    queryKey: ['vehicleRoutes', params],
    queryFn: () => getVehicleRoutes(params),
  })
}

export function useCreateVehicleRoute() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: createVehicleRoute,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['vehicleRoutes'] }),
  })
}

export function useUpdateVehicleRoute() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }) => updateVehicleRoute(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['vehicleRoutes'] }),
  })
}

export function useDeleteVehicleRoute() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: deleteVehicleRoute,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['vehicleRoutes'] }),
  })
}

export function useRestoreVehicleRoute() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: restoreVehicleRoute,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['vehicleRoutes'] }),
  })
}
