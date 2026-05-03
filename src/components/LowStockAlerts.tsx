import React, { useState, useEffect } from 'react'
import { AlertTriangle, Package, RefreshCw } from 'lucide-react'
import { inventoryService } from '../lib/inventoryService'
import type { Product } from '../types/inventory'

const LowStockAlerts: React.FC = () => {
  const [lowStockProducts, setLowStockProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchLowStockProducts()
  }, [])

  const fetchLowStockProducts = async () => {
    try {
      setLoading(true)
      const data = await inventoryService.getLowStockProducts()
      setLowStockProducts(data)
    } catch (error) {
      console.error('Failed to fetch low stock products:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Low Stock Alerts</h3>
        <div className="flex items-center justify-center h-32">
          <div className="text-gray-500">Loading alerts...</div>
        </div>
      </div>
    )
  }

  if (lowStockProducts.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Low Stock Alerts</h3>
          <div className="flex items-center text-green-600">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
            <span className="text-sm font-medium">All Good</span>
          </div>
        </div>
        <div className="flex items-center justify-center h-32 text-gray-500">
          <div className="text-center">
            <Package className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <p className="text-sm">No products are running low on stock</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Low Stock Alerts</h3>
        <div className="flex items-center text-yellow-600">
          <AlertTriangle className="w-5 h-5 mr-2" />
          <span className="text-sm font-medium">{lowStockProducts.length} Items</span>
        </div>
      </div>
      
      <div className="space-y-3">
        {lowStockProducts.map((product) => {
          const stockLevel = product.stock / product.min_stock
          const urgency = stockLevel <= 0.5 ? 'critical' : stockLevel <= 1 ? 'warning' : 'low'
          
          const urgencyColors = {
            critical: 'bg-red-50 border-red-200 text-red-700',
            warning: 'bg-yellow-50 border-yellow-200 text-yellow-700',
            low: 'bg-orange-50 border-orange-200 text-orange-700'
          }
          
          const urgencyBadges = {
            critical: 'bg-red-100 text-red-800',
            warning: 'bg-yellow-100 text-yellow-800',
            low: 'bg-orange-100 text-orange-800'
          }

          return (
            <div 
              key={product.id}
              className={`p-3 rounded-lg border ${urgencyColors[urgency]}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center">
                    <Package className="w-4 h-4 mr-2" />
                    <span className="font-medium">{product.name}</span>
                    <span className={`ml-2 px-2 py-0.5 rounded-full text-xs font-medium ${urgencyBadges[urgency]}`}>
                      {urgency === 'critical' ? 'Critical' : urgency === 'warning' ? 'Warning' : 'Low'}
                    </span>
                  </div>
                  <div className="text-sm opacity-75 mt-1">
                    SKU: {product.sku} • Category: {product.category}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold">
                    {product.stock}
                  </div>
                  <div className="text-xs opacity-75">
                    Min: {product.min_stock}
                  </div>
                </div>
              </div>
              
              {/* Stock level indicator */}
              <div className="mt-2">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${
                      urgency === 'critical' ? 'bg-red-500' : 
                      urgency === 'warning' ? 'bg-yellow-500' : 'bg-orange-500'
                    }`}
                    style={{ width: `${Math.min((product.stock / product.min_stock) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-200">
        <button
          onClick={fetchLowStockProducts}
          className="flex items-center text-sm text-gray-600 hover:text-gray-900 transition-colors"
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Refresh Alerts
        </button>
      </div>
    </div>
  )
}

export default LowStockAlerts
