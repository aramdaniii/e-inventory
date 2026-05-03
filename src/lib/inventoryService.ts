import { supabase } from './supabaseClient'
import type { Product, StockMovement } from '../types/inventory'

export const inventoryService = {
  // Products CRUD operations
  async getProducts(): Promise<Product[]> {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error
    return data as Product[]
  },

  async getProduct(id: string): Promise<Product> {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single()

    if (error) throw error
    return data as Product
  },

  async createProduct(product: Omit<Product, 'id' | 'created_at' | 'updated_at'>): Promise<Product> {
    const { data, error } = await supabase
      .from('products')
      .insert([product])
      .select()
      .single()

    if (error) throw error
    return data as Product
  },

  async updateProduct(id: string, product: Partial<Product>): Promise<Product> {
    const { data, error } = await supabase
      .from('products')
      .update(product)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data as Product
  },

  async deleteProduct(id: string): Promise<void> {
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id)

    if (error) throw error
  },

  // Stock operations
  async adjustStock(
    productId: string, 
    changeAmount: number, 
    type: 'in' | 'out', 
    userId: string
  ): Promise<void> {
    // First update the product stock
    const product = await this.getProduct(productId)
    const newStock = type === 'in' ? product.stock + changeAmount : product.stock - changeAmount

    if (newStock < 0) {
      throw new Error('Insufficient stock for this operation')
    }

    await this.updateProduct(productId, { stock: newStock })

    // Then log the stock movement
    const { error } = await supabase
      .from('stock_logs')
      .insert([{
        product_id: productId,
        change_amount: changeAmount,
        type,
        user_id: userId
      }])

    if (error) throw error
  },

  // Stock logs
  async getStockLogs(limit: number = 50): Promise<StockMovement[]> {
    const { data, error } = await supabase
      .from('stock_logs')
      .select(`
        *,
        products:product_id (
          name,
          sku
        )
      `)
      .order('created_at', { ascending: false })
      .limit(limit)

    if (error) throw error
    return data as StockMovement[]
  },

  // Analytics
  async getLowStockProducts(): Promise<Product[]> {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .lte('stock', 'min_stock')
      .order('stock', { ascending: true })

    if (error) throw error
    return data as Product[]
  },

  async getStockActivityData(days: number = 7) {
    const { data, error } = await supabase
      .from('stock_logs')
      .select('type, change_amount, created_at')
      .gte('created_at', new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString())
      .order('created_at', { ascending: true })

    if (error) throw error
    return data
  },

  // Real-time subscriptions
  subscribeToProducts(callback: (payload: any) => void) {
    return supabase
      .channel('products-changes')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'products' },
        callback
      )
      .subscribe()
  },

  subscribeToStockLogs(callback: (payload: any) => void) {
    return supabase
      .channel('stock-logs-changes')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'stock_logs' },
        callback
      )
      .subscribe()
  }
}
