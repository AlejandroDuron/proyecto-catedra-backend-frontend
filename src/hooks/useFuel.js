import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getFuelSupplies, createFuelSupply, updateFuelSupply, deleteFuelSupply, restoreFuelSupply } from '../api/fuel'

export function useFuelSupplies(params) {
  return useQuery({
    queryKey: ['fuelSupplies', params],
    queryFn: () => getFuelSupplies(params),
  })
}

export function useCreateFuelSupply() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: createFuelSupply,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['fuelSupplies'] }),
  })
}

export function useUpdateFuelSupply() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }) => updateFuelSupply(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['fuelSupplies'] }),
  })
}

export function useDeleteFuelSupply() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: deleteFuelSupply,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['fuelSupplies'] }),
  })
}

export function useRestoreFuelSupply() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: restoreFuelSupply,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['fuelSupplies'] }),
  })
}
