import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getRoles, createRole, updateRole, deleteRole, restoreRole } from '../api/roles'

export function useRoles(params) {
  return useQuery({
    queryKey: ['roles', params],
    queryFn: () => getRoles(params),
  })
}

export function useCreateRole() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: createRole,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['roles'] }),
  })
}

export function useUpdateRole() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }) => updateRole(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['roles'] }),
  })
}

export function useDeleteRole() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: deleteRole,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['roles'] }),
  })
}

export function useRestoreRole() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: restoreRole,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['roles'] }),
  })
}
