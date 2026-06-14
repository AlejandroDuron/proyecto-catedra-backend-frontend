import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getMaintenances, createMaintenance, updateMaintenance, deleteMaintenance } from '../api/maintenance'

export function useMaintenances(params) {
  return useQuery({
    queryKey: ['maintenances', params],
    queryFn: () => getMaintenances(params),
  })
}

export function useCreateMaintenance() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: createMaintenance,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['maintenances'] }),
  })
}

export function useUpdateMaintenance() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }) => updateMaintenance(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['maintenances'] }),
  })
}

export function useDeleteMaintenance() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: deleteMaintenance,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['maintenances'] }),
  })
}
