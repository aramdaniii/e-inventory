import { supabase } from './supabaseClient'

export interface ConnectionTestResult {
  success: boolean
  message: string
  details?: any
}

export const testSupabaseConnection = async (): Promise<ConnectionTestResult> => {
  try {
    // Test 1: Basic connectivity
    const { error } = await supabase
      .from('products')
      .select('count')
      .limit(1)
    
    if (error) {
      return {
        success: false,
        message: `Connection failed: ${error.message}`,
        details: error
      }
    }
    
    // Test 2: Check if we can read data
    const { data: products, error: productsError } = await supabase
      .from('products')
      .select('id, name, sku')
      .limit(1)
    
    if (productsError) {
      return {
        success: false,
        message: `Data read failed: ${productsError.message}`,
        details: productsError
      }
    }
    
    return {
      success: true,
      message: 'Connection healthy - can read data from Supabase',
      details: {
        productsCount: products?.length || 0,
        timestamp: new Date().toISOString()
      }
    }
    
  } catch (err) {
    return {
      success: false,
      message: `Unexpected error: ${err instanceof Error ? err.message : 'Unknown error'}`,
      details: err
    }
  }
}
