import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getDrivers, createDriver, updateDriver, deleteDriver, restoreDriver, assignDriver, unassignDriver } from '../api/drivers'

export function useDrivers(params) {
  return useQuery({
    queryKey: ['drivers', params],
    queryFn: () => getDrivers(params),
  })
}

export function useCreateDriver() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: createDriver,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['drivers'] }),
  })
}

export function useUpdateDriver() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }) => updateDriver(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['drivers'] }),
  })
}

export function useDeleteDriver() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: deleteDriver,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['drivers'] }),
  })
}

export function useRestoreDriver() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: restoreDriver,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['drivers'] }),
  })
}

export function useAssignDriver() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ driverId, vehicleId }) => assignDriver(driverId, vehicleId),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['drivers'] }),
  })
}

export function useUnassignDriver() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: unassignDriver,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['drivers'] }),
  })
}
