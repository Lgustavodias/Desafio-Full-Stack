'use client'

import { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import Link from 'next/link'

export default function RegisterPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { signUp } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (password !== confirmPassword) {
      setError('As senhas não coincidem')
      return
    }

    if (password.length < 6) {
      setError('A senha deve ter no mínimo 6 caracteres')
      return
    }

    setLoading(true)

    try {
      await signUp(email, password)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Erro ao criar conta')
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
                placeholder="Mínimo 6 caracteres"
              />
            </div>

            <div className="mb-20">
              <label htmlFor="confirmPassword" className="block text-lg font-medium text-slate-300 mb-6">
                Confirmar Senha
              </label>
              <input
                id="confirmPassword"
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="mt-1 block w-full rounded-lg border border-slate-500/30 bg-slate-700/20 backdrop-blur-sm px-6 py-4 text-white placeholder-slate-400 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400/30 text-xl"
                placeholder="Confirme sua senha"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-gradient-to-r from-green-600 to-blue-600 px-6 py-4 font-semibold text-white shadow-lg shadow-green-500/30 transition-all hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 text-lg"
            >
              {loading ? 'Criando conta...' : 'Criar Conta'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-400">
            Já tem uma conta?{' '}
            <Link href="/login" className="font-semibold text-blue-400 hover:text-blue-300 transition-colors">
              Faça login
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
