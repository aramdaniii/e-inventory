import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, AuthState, LoginCredentials, UserRole } from '../types/auth'

interface AuthStore extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>
  logout: () => void
  setUser: (user: User | null) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
}

// Mock user database
const mockUsers = [
  {
    id: '1',
    email: 'admin@inbar.com',
    name: 'Admin User',
    role: 'admin' as UserRole,
    password: 'admin123',
    created_at: new Date().toISOString()
  },
  {
    id: '2',
    email: 'staff@inbar.com',
    name: 'Staff User',
    role: 'staff' as UserRole,
    password: 'staff123',
    created_at: new Date().toISOString()
  }
]

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (credentials: LoginCredentials) => {
        set({ isLoading: true, error: null })

        try {
          // Simulate API call delay
          await new Promise(resolve => setTimeout(resolve, 1000))

          const mockUser = mockUsers.find(
            user => user.email === credentials.email && user.password === credentials.password
          )

          if (!mockUser) {
            throw new Error('Invalid email or password')
          }

          const { password, ...userWithoutPassword } = mockUser

          set({
            user: userWithoutPassword,
            isAuthenticated: true,
            isLoading: false,
            error: null
          })
        } catch (error) {
          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            error: error instanceof Error ? error.message : 'Login failed'
          })
        }
      },

      logout: () => {
        // Clear all auth state
        set({
          user: null,
          isAuthenticated: false,
          isLoading: false,
          error: null
        })
        
        // Clear persisted storage
        localStorage.removeItem('auth-storage')
        
        // Hard redirect to login page
        window.location.href = '/login'
      },

      setUser: (user: User | null) => {
        set({
          user,
          isAuthenticated: !!user
        })
      },

      setLoading: (loading: boolean) => {
        set({ isLoading: loading })
      },

      setError: (error: string | null) => {
        set({ error })
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated
      })
    }
  )
)
