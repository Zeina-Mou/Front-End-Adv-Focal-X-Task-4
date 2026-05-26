export interface User {
  first_name: string
  last_name: string
  profile_image_url: string
}

export interface Item {
  id: number
  name: string
  price: string
  image_url: string
  created_at: string
  updated_at: string
}

export interface AuthResponse {
  token: string
  user: User
  data?: {
    token: string
    user: User
  }
}

