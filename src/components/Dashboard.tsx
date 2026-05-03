import React, { useState, useEffect } from 'react'
import StockActivityChart from './StockActivityChart'
import LowStockAlerts from './LowStockAlerts'
import { inventoryService } from '../lib/inventoryService'

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState({
    total: 0,
    inStock: 0,
    lowStock: 0,
    outOfStock: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
    
    // Set up real-time subscriptions
    const productsSubscription = inventoryService.subscribeToProducts(() => {
      fetchStats()
    })
    
    const stockLogsSubscription = inventoryService.subscribeToStockLogs(() => {
      fetchStats()
    })

    return () => {
      productsSubscription.unsubscribe()
      stockLogsSubscription.unsubscribe()
    }
  }, [])

  const fetchStats = async () => {
    try {
      setLoading(true)
      const products = await inventoryService.getProducts()
      
      const newStats = products.reduce((acc, product) => {
        acc.total++
        if (product.stock === 0) {
          acc.outOfStock++
        } else if (product.stock <= product.min_stock) {
          acc.lowStock++
        } else {
          acc.inStock++
        }
        return acc
      }, { total: 0, inStock: 0, lowStock: 0, outOfStock: 0 })
      
      setStats(newStats)
    } catch (error) {
      console.error('Failed to fetch stats:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Stats Cards */}
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-indigo-50 rounded-lg p-4">
            <div className="text-indigo-600 text-2xl font-bold">
              {loading ? '...' : stats.total}
            </div>
            <div className="text-indigo-900 text-sm">Total Products</div>
          </div>
          <div className="bg-green-50 rounded-lg p-4">
            <div className="text-green-600 text-2xl font-bold">
              {loading ? '...' : stats.inStock}
            </div>
            <div className="text-green-900 text-sm">In Stock</div>
          </div>
          <div className="bg-yellow-50 rounded-lg p-4">
            <div className="text-yellow-600 text-2xl font-bold">
              {loading ? '...' : stats.lowStock}
            </div>
            <div className="text-yellow-900 text-sm">Low Stock</div>
          </div>
          <div className="bg-red-50 rounded-lg p-4">
            <div className="text-red-600 text-2xl font-bold">
              {loading ? '...' : stats.outOfStock}
            </div>
            <div className="text-red-900 text-sm">Out of Stock</div>
          </div>
        </div>
      </div>

      {/* Charts and Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <StockActivityChart days={7} />
        <LowStockAlerts />
      </div>
    </div>
  )
}

export default Dashboard
