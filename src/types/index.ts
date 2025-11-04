export interface GameListItem {
  id: number
  title: string
  short_description?: string
  price: number
  original_price?: number
  developer?: string
  genre?: string
  platform?: string
  is_available: boolean
  is_featured?: boolean
  image_url?: string
  release_date?: string
  created_at: string
}

export interface GameDetail extends GameListItem {
  description?: string
  publisher?: string
  trailer_url?: string
  system_requirements?: string
  stock?: number
  updated_at?: string
  reviews_count?: number
  average_rating?: number
}

export interface Order {
  id: number
  total_amount: number
  status: string
  payment_method?: string
  created_at: string
  updated_at: string
  items_count: number
  items: Array<{
    game_id: number
    game_title: string
    quantity: number
    price: number
  }>
}

export interface Review {
  id: number
  user_id: number
  username: string
  rating: number
  comment: string
  is_verified: boolean
  created_at: string
  updated_at: string
}

export interface Pagination<T> {
  items: T[]
  total: number
  pages: number
  current_page: number
  per_page: number
  has_next: boolean
  has_prev: boolean
}

export interface User {
  id: number
  username: string
  email: string
  balance: number
  role: string
}