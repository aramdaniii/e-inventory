export interface Product {
  id: string
  name: string
  sku: string
  category: string
  stock: number
  min_stock: number
  price: number
  created_at: string
  updated_at: string
}

export interface ProductCategory {
  id: string
  name: string
  description?: string
  created_at: string
}

export interface StockMovement {
  id: string
  product_id: string
  change_amount: number
  type: 'in' | 'out'
  user_id: string
  created_at: string
  products?: {
    name: string
    sku: string
  }
}
