'use client'

import { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import Link from 'next/link'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { signIn } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await signIn(email, password)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Erro ao fazer login')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-900 via-purple-900 to-blue-800 px-4 py-16">
      <div className="w-full max-w-xl">
        <div className="rounded-3xl bg-gradient-to-br from-slate-800/20 to-slate-900/30 backdrop-blur-md px-12 py-16 shadow-2xl border border-slate-700/20 my-8">
          <div className="mb-12 text-center">
            <h1 className="text-4xl font-bold text-white">💰 Carteira Digital</h1>
            <p className="mt-4 text-slate-300 text-lg">Gerencie suas finanças com segurança</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-16">
            {error && (
              <div className="rounded-lg bg-red-500/10 border border-red-500/50 px-4 py-3 text-red-400 mb-12">
                {error}
              </div>
            )}

            <div className="mb-20">
              <label htmlFor="email" className="block text-lg font-medium text-slate-300 mb-6">
                E-mail
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 block w-full rounded-lg border border-slate-500/30 bg-slate-700/20 backdrop-blur-sm px-6 py-4 text-white placeholder-slate-400 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400/30 text-xl"
                placeholder="seu@email.com"
              />
            </div>

            <div className="mb-20">
              <label htmlFor="password" className="block text-lg font-medium text-slate-300 mb-6">
                Senha
              </label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 block w-full rounded-lg border border-slate-500/30 bg-slate-700/20 backdrop-blur-sm px-6 py-4 text-white placeholder-slate-400 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400/30 text-xl"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4 font-semibold text-white shadow-lg shadow-blue-500/30 transition-all hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 text-lg"
            >
              {loading ? 'Entrando...' : 'Entrar'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-400">
            Não tem uma conta?{' '}
            <Link href="/register" className="font-semibold text-blue-400 hover:text-blue-300 transition-colors">
              Cadastre-se
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
