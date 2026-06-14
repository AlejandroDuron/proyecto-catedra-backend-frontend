import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getRoutes, createRoute, updateRoute, deleteRoute, restoreRoute } from '../api/routes'

export function useRoutes(params) {
  return useQuery({
    queryKey: ['routes', params],
    queryFn: () => getRoutes(params),
  })
}

export function useCreateRoute() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: createRoute,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['routes'] }),
  })
}

export function useUpdateRoute() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }) => updateRoute(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['routes'] }),
  })
}

export function useDeleteRoute() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: deleteRoute,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['routes'] }),
  })
}

export function useRestoreRoute() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: restoreRoute,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['routes'] }),
  })
}
