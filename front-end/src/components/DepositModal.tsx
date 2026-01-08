'use client'

import { useState, useEffect } from 'react'
import { transactionService } from '@/services/transaction.service'

interface DepositModalProps {
  onClose: () => void
  onSuccess: () => void
}

export default function DepositModal({ onClose, onSuccess }: DepositModalProps) {
  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  const formatCurrency = (value: string) => {
    if (!isClient) return '0,00'
    // Remove tudo exceto números
    const numbers = value.replace(/\D/g, '')
    
    if (!numbers) return ''
    
    // Converte para número e divide por 100 para ter centavos
    const numberValue = parseFloat(numbers) / 100
    
    // Formata como moeda brasileira
    return numberValue.toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  }

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCurrency(e.target.value)
    setAmount(formatted)
  }

  const getNumericValue = (formattedValue: string): number => {
    // Remove pontos e substitui vírgula por ponto
    return parseFloat(formattedValue.replace(/\./g, '').replace(',', '.')) || 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await transactionService.deposit({
        amount: getNumericValue(amount),
        description,
      })
      onSuccess()
    } catch (err: unknown) {
      const message = err instanceof Error && 'response' in err 
        ? (err as { response?: { data?: { message?: string } } }).response?.data?.message 
        : undefined
      setError(message || 'Erro ao realizar depósito')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 px-8 py-6 shadow-2xl border border-slate-700/50">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">💵 Depositar</h2>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 transition-all hover:bg-slate-700/50 hover:text-white"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="rounded-lg bg-red-500/10 border border-red-500/50 px-4 py-3 text-sm text-red-400">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="amount" className="block text-sm font-medium text-slate-300">
              Valor (R$)
            </label>
            <input
              id="amount"
              type="text"
              inputMode="numeric"
              required
              value={amount}
              onChange={handleAmountChange}
              className="mt-1 block w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2.5 text-white placeholder-slate-400 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20"
              placeholder="0,00"
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-slate-300">
              Descrição (opcional)
            </label>
            <input
              id="description"
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1 block w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2.5 text-white placeholder-slate-400 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20"
              placeholder="Motivo do depósito (opcional)"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-lg border border-slate-600 px-4 py-2.5 font-medium text-slate-300 transition-all hover:bg-slate-700/50 hover:text-white"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 rounded-lg bg-gradient-to-r from-green-600 to-green-700 px-4 py-2.5 font-semibold text-white shadow-lg shadow-green-500/50 transition-all hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? 'Depositando...' : 'Depositar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
