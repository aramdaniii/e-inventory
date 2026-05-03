import React, { useState, useEffect } from 'react'
import { 
  Menu, 
  X, 
  Package, 
  Home,
  Bell,
  Search,
  User,
  LogOut,
  PackageOpen,
  FileText,
  ChevronDown
} from 'lucide-react'
import { useAuthStore } from '../store/authStore'
import { Link, useLocation } from 'react-router-dom'
import type { UserRole } from '../types/auth'
import { inventoryService } from '../lib/inventoryService'
import type { Product } from '../types/inventory'

interface LayoutProps {
  children: React.ReactNode
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [notificationOpen, setNotificationOpen] = useState(false)
  const [lowStockProducts, setLowStockProducts] = useState<Product[]>([])
  const { user, logout } = useAuthStore()
  const location = useLocation()

  const getNavigation = (role: UserRole) => {
    const baseNavigation = [
      { name: 'Dashboard', href: '/', icon: Home, current: location.pathname === '/' },
    ]

    if (role === 'admin') {
      return [
        ...baseNavigation,
        { name: 'Inventory Management', href: '/inventory', icon: Package, current: location.pathname === '/inventory' },
        { name: 'Audit Logs', href: '/audit-logs', icon: FileText, current: location.pathname === '/audit-logs' },
      ]
    } else {
      return [
        ...baseNavigation,
        { name: 'Stock Movement', href: '/stock-movement', icon: PackageOpen, current: location.pathname === '/stock-movement' },
      ]
    }
  }

  const navigation = user ? getNavigation(user.role) : []

  useEffect(() => {
    const fetchLowStockProducts = async () => {
      try {
        const data = await inventoryService.getLowStockProducts()
        setLowStockProducts(data)
      } catch (error) {
        console.error('Failed to fetch low stock products:', error)
      }
    }

    if (user) {
      fetchLowStockProducts()
    }
  }, [user])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile sidebar */}
      <div className={`fixed inset-0 z-50 lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`}>
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)} />
        <div className="fixed inset-y-0 left-0 flex flex-col w-64 bg-white">
          <div className="flex items-center justify-between h-16 px-4 bg-indigo-600">
            <div className="flex items-center">
              <Package className="w-8 h-8 text-white" />
              <span className="ml-2 text-xl font-semibold text-white">InBar</span>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="text-white hover:text-gray-200"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <nav className="flex-1 px-2 py-4 space-y-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center px-2 py-2 text-sm font-medium rounded-md ${
                  item.current
                    ? 'bg-indigo-100 text-indigo-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <item.icon className="w-5 h-5 mr-3" />
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0">
        <div className="flex flex-col flex-grow bg-white border-r border-gray-200">
          <div className="flex items-center h-16 px-4 bg-indigo-600">
            <Package className="w-8 h-8 text-white" />
            <span className="ml-2 text-xl font-semibold text-white">InBar</span>
          </div>
          <nav className="flex-1 px-2 py-4 space-y-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center px-2 py-2 text-sm font-medium rounded-md ${
                  item.current
                    ? 'bg-indigo-100 text-indigo-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <item.icon className="w-5 h-5 mr-3" />
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
            <button
              onClick={() => setSidebarOpen(true)}
              className="text-gray-500 hover:text-gray-600 lg:hidden"
            >
              <Menu className="w-6 h-6" />
            </button>
            
            <div className="flex-1 max-w-lg mx-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="relative">
                <button 
                  onClick={() => setNotificationOpen(!notificationOpen)}
                  className="relative p-2 text-gray-400 hover:text-gray-500"
                >
                  <Bell className="w-6 h-6" />
                  {lowStockProducts.length > 0 && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                  )}
                </button>
                
                {/* Notification Dropdown */}
                {notificationOpen && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                    <div className="p-4 border-b border-gray-200">
                      <h3 className="text-sm font-semibold text-gray-900">Low Stock Alerts</h3>
                      <p className="text-xs text-gray-500 mt-1">
                        {lowStockProducts.length} products need attention
                      </p>
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                      {lowStockProducts.length === 0 ? (
                        <div className="p-4 text-center text-gray-500">
                          <Package className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                          <p className="text-sm">No low stock alerts</p>
                        </div>
                      ) : (
                        <div className="p-2">
                          {lowStockProducts.slice(0, 5).map((product) => (
                            <div key={product.id} className="p-2 hover:bg-gray-50 rounded-lg">
                              <div className="flex items-center justify-between">
                                <div>
                                  <p className="text-sm font-medium text-gray-900">{product.name}</p>
                                  <p className="text-xs text-gray-500">SKU: {product.sku}</p>
                                </div>
                                <div className="text-right">
                                  <span className={`text-sm font-medium ${
                                    product.stock === 0 ? 'text-red-600' : 'text-yellow-600'
                                  }`}>
                                    {product.stock}
                                  </span>
                                  <p className="text-xs text-gray-500">Min: {product.min_stock}</p>
                                </div>
                              </div>
                            </div>
                          ))}
                          {lowStockProducts.length > 5 && (
                            <div className="p-2 text-center">
                              <button className="text-sm text-indigo-600 hover:text-indigo-900">
                                View all {lowStockProducts.length} alerts
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-gray-700">{user?.name}</span>
                  <span className="text-xs text-gray-500 capitalize">{user?.role}</span>
                </div>
                <button
                  onClick={logout}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}

export default Layout
