import api from '@/api/client'

export const authAPI = {
  login: (username: string, password: string) =>
    api.post('/v1/auth/login', { username, password }),
  register: (username: string, email: string, password: string) =>
    api.post('/v1/auth/register', { username, email, password }),
}

export const gamesAPI = {
  getList: (params: any) => api.get('/v1/games', { params }),
  getById: (id: number, fields?: string[]) =>
    api.get(`/v1/games/${id}`, { params: fields ? { fields: fields.join(',') } : {} }),
}

export const ordersAPI = {
  getList: (page: number, perPage: number) =>
    api.get('/v1/orders', { params: { page, per_page: perPage } }),
  create: (items: Array<{ game_id: number; quantity: number }>, idempotencyKey: string) =>
    api.post('/v1/orders', { items }, { headers: { 'Idempotency-Key': idempotencyKey } }),
}

export const userAPI = {
  getProfile: (fields?: string[]) =>
    api.get('/v1/user/profile', { params: fields ? { fields: fields.join(',') } : {} }),
  deposit: (amount: number, idempotencyKey: string) =>
    api.post('/v1/user/deposit', { amount }, { headers: { 'Idempotency-Key': idempotencyKey } }),
}

export const reviewsAPI = {
  getList: (gameId: number, page: number, perPage: number) =>
    api.get(`/v2/games/${gameId}/reviews`, { params: { page, per_page: perPage } }),
  create: (gameId: number, rating: number, comment: string) =>
    api.post(`/v2/games/${gameId}/reviews`, { rating, comment }),
}
