'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { authService } from '@/services/auth.service'
import { useRouter } from 'next/navigation'

interface AuthContextData {
  isAuthenticated: boolean
  userId: string | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<void>
  signUp: (email: string, password: string) => Promise<void>
  signOut: () => void
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  
  // Inicializar estados vazios e carregar do localStorage após montagem
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [userId, setUserId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  // Verificar autenticação apenas no cliente
  useEffect(() => {
    const token = authService.getToken()
    const id = authService.getUserId()
    
    if (token && id) {
      setIsAuthenticated(true)
      setUserId(id)
    }
    
    setLoading(false)
  }, [])

  const signIn = async (email: string, password: string) => {
    try {
      const response = await authService.signIn(email, password)
      authService.saveAuth(response.token.token, response.id)
      setIsAuthenticated(true)
      setUserId(response.id)
      router.push('/dashboard')
    } catch (error: unknown) {
      const message = error instanceof Error && 'response' in error 
        ? (error as { response?: { data?: { message?: string } } }).response?.data?.message 
        : undefined
      throw new Error(message || 'Erro ao fazer login')
    }
  }

  const signUp = async (email: string, password: string) => {
    try {
      const response = await authService.signUp(email, password)
      authService.saveAuth(response.token.token, response.id)
      setIsAuthenticated(true)
      setUserId(response.id)
      router.push('/dashboard')
    } catch (error: unknown) {
      const message = error instanceof Error && 'response' in error 
        ? (error as { response?: { data?: { message?: string } } }).response?.data?.message 
        : undefined
      throw new Error(message || 'Erro ao criar conta')
    }
  }

  const signOut = () => {
    authService.clearAuth()
    setIsAuthenticated(false)
    setUserId(null)
    router.push('/login')
  }

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, userId, loading, signIn, signUp, signOut }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
