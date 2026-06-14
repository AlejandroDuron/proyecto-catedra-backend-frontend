import { useMutation, useQueryClient } from '@tanstack/react-query'
import { login as loginApi, logout as logoutApi } from '../api/auth'

export function useLogin() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: loginApi,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['user'] }),
  })
}

export function useLogout() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: logoutApi,
    onSuccess: () => {
      qc.clear()
    },
  })
}
