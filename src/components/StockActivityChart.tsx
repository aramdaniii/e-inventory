import React, { useState, useEffect } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { inventoryService } from '../lib/inventoryService'

interface ChartData {
  date: string
  stockIn: number
  stockOut: number
}

interface StockActivityChartProps {
  days?: number
}

const StockActivityChart: React.FC<StockActivityChartProps> = ({ days = 7 }) => {
  const [data, setData] = useState<ChartData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchChartData()
  }, [days])

  const fetchChartData = async () => {
    try {
      setLoading(true)
      const stockData = await inventoryService.getStockActivityData(days)
      
      // Process data for chart
      const processedData: ChartData[] = []
      const today = new Date()
      
      // Initialize last N days with zero values
      for (let i = days - 1; i >= 0; i--) {
        const date = new Date(today)
        date.setDate(date.getDate() - i)
        const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
        
        processedData.push({
          date: dateStr,
          stockIn: 0,
          stockOut: 0
        })
      }
      
      // Aggregate stock data by date
      stockData.forEach(log => {
        const logDate = new Date(log.created_at)
        const dateStr = logDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
        
        const dayData = processedData.find(d => d.date === dateStr)
        if (dayData) {
          if (log.type === 'in') {
            dayData.stockIn += log.change_amount
          } else {
            dayData.stockOut += log.change_amount
          }
        }
      })
      
      setData(processedData)
    } catch (error) {
      console.error('Failed to fetch chart data:', error)
    } finally {
      setLoading(false)
    }
  }

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="text-sm font-medium text-gray-900 mb-2">{payload[0].payload.date}</p>
          <div className="space-y-1">
            <div className="flex items-center text-sm">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
              <span className="text-gray-600">Stock In: </span>
              <span className="font-medium text-green-600 ml-1">{payload[0].payload.stockIn}</span>
            </div>
            <div className="flex items-center text-sm">
              <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
              <span className="text-gray-600">Stock Out: </span>
              <span className="font-medium text-red-600 ml-1">{payload[0].payload.stockOut}</span>
            </div>
          </div>
        </div>
      )
    }
    return null
  }

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Stock Activity</h3>
        <div className="h-64 flex items-center justify-center">
          <div className="text-gray-500">Loading chart data...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Stock Activity</h3>
        <div className="flex items-center space-x-4 text-sm">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
            <span className="text-gray-600">Stock In</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
            <span className="text-gray-600">Stock Out</span>
          </div>
        </div>
      </div>
      
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="date" 
              tick={{ fontSize: 12 }}
              stroke="#6b7280"
            />
            <YAxis 
              tick={{ fontSize: 12 }}
              stroke="#6b7280"
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar 
              dataKey="stockIn" 
              fill="#10b981" 
              radius={[4, 4, 0, 0]}
              name="Stock In"
            />
            <Bar 
              dataKey="stockOut" 
              fill="#ef4444" 
              radius={[4, 4, 0, 0]}
              name="Stock Out"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      <div className="mt-4 text-center text-sm text-gray-500">
        Last {days} days activity
      </div>
    </div>
  )
}

export default StockActivityChart
