import { api } from '@/api'

export async function getCars(params: Record<string, string | number | boolean>) {
  const response = await api.get('/cars', {
    params,
  })

  return response.data
}
