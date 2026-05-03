import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import Login from '../pages/Login'

interface ProtectedRouteProps {
  children: React.ReactNode
  allowedRoles?: string[]
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, allowedRoles }) => {
  const { isAuthenticated, user, setUser } = useAuthStore()
  const navigate = useNavigate()

  useEffect(() => {
    // Check if there's a stored user session on mount
    const storedUser = localStorage.getItem('auth-storage')
    if (storedUser && !user) {
      try {
        const parsed = JSON.parse(storedUser)
        if (parsed.state?.user) {
          setUser(parsed.state.user)
        }
      } catch (error) {
        console.error('Failed to parse stored auth data:', error)
        localStorage.removeItem('auth-storage')
      }
    }
  }, [user, setUser])

  useEffect(() => {
    // Role-based redirect logic - only check if user is authenticated and has a role
    if (isAuthenticated && user && allowedRoles) {
      if (!allowedRoles.includes(user.role)) {
        navigate('/', { replace: true })
      }
    }
  }, [isAuthenticated, user, allowedRoles, navigate])

  // If not authenticated, show login page
  if (!isAuthenticated || !user) {
    return <Login />
  }

  // If authenticated and role check passes, show children
  return <>{children}</>
}

export default ProtectedRoute
