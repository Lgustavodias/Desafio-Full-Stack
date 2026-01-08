'use client'

import { useState, useEffect } from 'react'
import { transactionService } from '@/services/transaction.service'

interface TransferModalProps {
  onClose: () => void
  onSuccess: () => void
}

export default function TransferModal({ onClose, onSuccess }: TransferModalProps) {
  const [receiverEmail, setReceiverEmail] = useState('')
  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  const formatCurrency = (value: string) => {    if (!isClient) return '0,00'    // Remove tudo exceto números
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
      await transactionService.transfer({
        receiverEmail,
        amount: getNumericValue(amount),
        description,
      })
      onSuccess()
    } catch (err: unknown) {
      console.error('Erro na transferência:', err)
      
      if (err && typeof err === 'object' && 'response' in err) {
        const axiosError = err as { 
          response?: { 
            data?: { 
              message?: string
              messages?: string[]
              errors?: Array<{ message: string; field?: string }>
            }
            status?: number
          } 
        }
        
        const responseData = axiosError.response?.data
        const status = axiosError.response?.status
        
        // Tentar extrair a mensagem de erro de diferentes formatos
        let errorMessage = 'Erro ao realizar transferência'
        
        if (responseData?.message) {
          errorMessage = responseData.message
        } else if (responseData?.messages && responseData.messages.length > 0) {
          errorMessage = responseData.messages.join(', ')
        } else if (responseData?.errors && responseData.errors.length > 0) {
          errorMessage = responseData.errors.map(e => e.message).join(', ')
        }
        
        // Mapear mensagens específicas para português
        if (errorMessage.includes('The selected receiverEmail is invalid')) {
          errorMessage = 'E-mail não cadastrado no nosso banco'
        }
        
        // Adicionar código de status se disponível
        if (status) {
          console.log(`Status: ${status}, Mensagem: ${errorMessage}`)
        }
        
        setError(errorMessage)
      } else if (err instanceof Error) {
        setError(err.message)
      } else {
        setError('Erro ao realizar transferência')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 px-8 py-6 shadow-2xl border border-slate-700/50">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">📤 Transferir</h2>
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
            <label htmlFor="receiverEmail" className="block text-sm font-medium text-slate-300">
              Email do destinatário
            </label>
            <input
              id="receiverEmail"
              type="email"
              required
              value={receiverEmail}
              onChange={(e) => setReceiverEmail(e.target.value)}
              className="mt-1 block w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2.5 text-white placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              placeholder="destinatario@email.com"
            />
          </div>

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
              className="mt-1 block w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2.5 text-white placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              placeholder="0,00"
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-slate-300">
              Descrição
            </label>
            <input
              id="description"
              type="text"
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1 block w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2.5 text-white placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              placeholder="Motivo da transferência"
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
              className="flex-1 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 px-4 py-2.5 font-semibold text-white shadow-lg shadow-blue-500/50 transition-all hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? 'Enviando...' : 'Transferir'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
