'use client'

import { useState, useEffect } from 'react'
import { Transaction } from '@/types'
import { transactionService } from '@/services/transaction.service'
import { authService } from '@/services/auth.service'
import ConfirmModal from './ConfirmModal'

interface TransactionListProps {
  transactions: Transaction[]
  balance: number
  onReverseSuccess: () => void
}

export default function TransactionList({ transactions, balance, onReverseSuccess }: TransactionListProps) {
  const [reversing, setReversing] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [expandedTransactions, setExpandedTransactions] = useState<Set<string>>(new Set())
  const [confirmReverseId, setConfirmReverseId] = useState<string | null>(null)
  const [isClient, setIsClient] = useState(false)
  const userId = authService.getUserId()

  useEffect(() => {
    setIsClient(true)
  }, [])

 
  const toggleTransaction = (transactionId: string) => {
    setExpandedTransactions(prev => {
      const newSet = new Set(prev)
      if (newSet.has(transactionId)) {
        newSet.delete(transactionId)
      } else {
        newSet.add(transactionId)
      }
      return newSet
    })
  }

  const formatCurrency = (value: number) => {
    if (!isClient) return 'R$ 0,00'
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value)
  }

  const formatDate = (dateString: string) => {
    if (!isClient) return 'Carregando...'
    const date = new Date(dateString)
    if (isNaN(date.getTime())) {
      return 'Data inválida'
    }
    return date.toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const handleReverse = async (transactionId: string) => {
    setError('')
    setReversing(transactionId)
    setConfirmReverseId(null)

    try {
      await transactionService.reverse({
        transactionId,
        reason: 'Solicitado pelo usuário',
      })
      onReverseSuccess()
    } catch (err: unknown) {
      const message = err instanceof Error && 'response' in err 
        ? (err as { response?: { data?: { message?: string } } }).response?.data?.message 
        : undefined
      setError(message || 'Erro ao reverter transação')
    } finally {
      setReversing(null)
    }
  }

  const getTransactionIcon = (transaction: Transaction) => {
    if (transaction.type === 'deposit') return '💵'
    const senderId = transaction.senderId || transaction.sender_id
    if (senderId === userId) return '📤'
    return '📥'
  }

  const getTransactionLabel = (transaction: Transaction) => {
    if (transaction.type === 'deposit') return 'Depósito'
    const senderId = transaction.senderId || transaction.sender_id
    if (senderId === userId) return 'Transferência enviada'
    return 'Transferência recebida'
  }

  const getAmountColor = (transaction: Transaction) => {
    if (transaction.reversedBy) return 'text-slate-500' // Transação foi revertida
    const receiverId = transaction.receiverId || transaction.receiver_id
    if (transaction.type === 'deposit' || receiverId === userId) return 'text-green-400'
    return 'text-red-400'
  }

  const getAmountPrefix = (transaction: Transaction) => {
    const receiverId = transaction.receiverId || transaction.receiver_id
    if (transaction.type === 'deposit' || receiverId === userId) return '+'
    return '-'
  }

  return (
    <div className="rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 px-8 py-6 shadow-xl border border-slate-700/50">
      <div 
        className="mb-6 flex items-center justify-between cursor-pointer hover:opacity-90 transition-opacity"
        onClick={() => setIsCollapsed(!isCollapsed)}
      >
        <h2 className="flex-1 text-xl font-bold text-white text-center">Histórico de Transações</h2>
        <button
          onClick={(e) => {
            e.stopPropagation()
            setIsCollapsed(!isCollapsed)
          }}
          className="rounded-lg bg-slate-700/50 p-2 text-slate-300 transition-all hover:bg-slate-600/50 hover:text-white"
          title={isCollapsed ? 'Expandir' : 'Recolher'}
        >
          <svg 
            className={`h-5 w-5 transition-transform ${isCollapsed ? 'rotate-180' : ''}`} 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>

      {!isCollapsed && (
        <>
          {error && (
            <div className="mb-4 rounded-lg bg-red-500/10 border border-red-500/50 px-4 py-3 text-sm text-red-400">
              {error}
            </div>
          )}

          {transactions.length === 0 ? (
            <div className="py-12 text-center text-slate-400">
              <p className="text-lg">Nenhuma transação ainda</p>
              <p className="text-sm">Suas transações aparecerão aqui</p>
            </div>
          ) : (
            <div className="space-y-3">
          {transactions
            .filter(t => !(t.isReversal || t.is_reversal)) // Não mostrar transações de reversão como itens separados
            .map((transaction) => {
            const isExpanded = expandedTransactions.has(transaction.id)
            const reversedById = transaction.reversedBy || transaction.reversed_by // Suporte a snake_case
            const reversalTransaction = transactions.find(t => t.id === reversedById) // Encontra a transação que reverteu esta
            const isReversed = !!reversedById // Transação foi revertida se tem reversedBy
            
          
            
            return (
            <div
              key={transaction.id}
              onClick={() => toggleTransaction(transaction.id)}
              className={`relative rounded-lg border p-4 transition-all cursor-pointer ${
                isReversed
                  ? 'border-slate-700/50 bg-slate-800/30'
                  : 'border-slate-700/50 bg-slate-800/50 hover:border-slate-600 hover:bg-slate-700/50'
              }`}
            >
              {isReversed && (
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500/20 border border-red-500/50 px-4 py-1.5 text-xs font-bold text-red-400 shadow-lg z-10">
                  Cancelado(a)
                </div>
              )}
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-slate-700/50 text-2xl">
                    {getTransactionIcon(transaction)}
                  </div>
                  <div>
                    <p className="font-semibold text-white whitespace-nowrap">
                      {getTransactionLabel(transaction)}
                    </p>
                    {isExpanded && (
                      <>
                        <p className="text-sm text-slate-400 mt-1">{transaction.description}</p>
                        <p className="text-xs text-slate-500 mt-1">{formatDate(transaction.created_at || transaction.createdAt)}</p>
                        {reversedById && reversalTransaction && (
                          <div className="mt-2 rounded-lg bg-slate-700/30 border border-slate-600/50 p-3">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="rounded-full bg-slate-700/50 px-2 py-0.5 text-xs font-medium text-slate-400">
                                Revertida
                              </span>
                            </div>
                            <p className="text-xs text-slate-400">
                              <span className="font-medium">Data da reversão:</span> {formatDate(reversalTransaction.created_at || reversalTransaction.createdAt)}
                            </p>
                            <p className="text-xs text-slate-400">
                              <span className="font-medium">Motivo:</span> {reversalTransaction.description}
                            </p>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3 flex-shrink-0">
                  <p className={`text-lg font-bold whitespace-nowrap ${getAmountColor(transaction)}`}>
                    {getAmountPrefix(transaction)}
                    {formatCurrency(transaction.amount)}
                  </p>

                  {transaction.status === 'completed' && !reversedById && (transaction.receiverId || transaction.receiver_id) === userId && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        setConfirmReverseId(transaction.id)
                      }}
                      disabled={reversing === transaction.id}
                      className="rounded-lg bg-yellow-500/10 px-3 py-1.5 text-sm font-medium text-yellow-400 border border-yellow-500/30 transition-all hover:bg-yellow-500/20 hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap"
                    >
                      {reversing === transaction.id ? 'Revertendo...' : 'Reverter'}
                    </button>
                  )}

                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      toggleTransaction(transaction.id)
                    }}
                    className="rounded-lg bg-slate-700/50 p-2 text-slate-400 transition-all hover:bg-slate-600/50 hover:text-white flex-shrink-0"
                  >
                    <svg 
                      className={`h-4 w-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            )
          })}
            </div>
          )}
        </>
      )}

      {/* Modal de confirmação */}
      {confirmReverseId && (() => {
        const transaction = transactions.find(t => t.id === confirmReverseId)
        const willBeNegative = transaction && balance < transaction.amount
        const newBalance = transaction ? balance - transaction.amount : balance
        
        return (
          <ConfirmModal
            title="Reverter transação"
            message="Tem certeza que deseja reverter esta transação? Esta ação não pode ser desfeita."
            warningMessage={willBeNegative ? `Atenção: Seu saldo ficará negativo após a reversão (R$ ${newBalance.toFixed(2).replace('.', ',')})` : undefined}
            confirmText="Sim, reverter"
            cancelText="Cancelar"
            onConfirm={() => handleReverse(confirmReverseId)}
            onCancel={() => setConfirmReverseId(null)}
          />
        )
      })()}
    </div>
  )
}
