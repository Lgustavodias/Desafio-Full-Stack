'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { transactionService } from '@/services/transaction.service'
import BalanceCard from '@/components/BalanceCard'
import TransactionList from '@/components/TransactionList'
import TransferModal from '@/components/TransferModal'
import DepositModal from '@/components/DepositModal'
import { Transaction } from '@/types'

export default function DashboardPage() {
  const { signOut } = useAuth()
  const [balance, setBalance] = useState<number>(0)
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)
  const [showTransferModal, setShowTransferModal] = useState(false)
  const [showDepositModal, setShowDepositModal] = useState(false)

  const loadData = async () => {
    try {
      const [balanceData, transactionsData] = await Promise.all([
        transactionService.getBalance(),
        transactionService.getTransactions(),
      ])
      setBalance(balanceData.data.balance)
      setTransactions(transactionsData.data)
    } catch (error) {
      console.error('Erro ao carregar dados:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleTransactionSuccess = () => {
    loadData()
    setShowTransferModal(false)
    setShowDepositModal(false)
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary-500 border-t-transparent"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-700/50 bg-slate-900/50 backdrop-blur-sm relative">
        <div className="w-full px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-3xl font-bold text-white">💰 Carteira Digital</h1>
              <p className="text-sm text-slate-400 mt-1">Gerencie suas finanças com segurança</p>
            </div>
          </div>
        </div>
        <button
          onClick={signOut}
          className="absolute top-6 right-8 rounded-lg border border-slate-600 bg-slate-800 px-6 py-3 text-base font-medium text-slate-300 transition-all hover:bg-slate-700 hover:text-white hover:scale-105"
        >
          Sair
        </button>
      </header>

      {/* Main Content */}
      <div className="flex items-center justify-center py-8">
        <div className="w-full max-w-5xl px-4 sm:px-6 lg:px-8">
          <main>
            <div className="space-y-8">
              {/* Balance Card - Full Width */}
            <div className="relative">
              <BalanceCard balance={balance} />
            </div>

            {/* Action Buttons */}
            <div className="grid gap-4 sm:grid-cols-2">
              <button
                onClick={() => setShowTransferModal(true)}
                className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 font-semibold text-white shadow-lg transition-all hover:shadow-blue-500/50 hover:scale-105"
              >
                <div className="flex items-center justify-center gap-3">
                  <span className="text-2xl">📤</span>
                  <span>Transferir</span>
                </div>
              </button>
              <button
                onClick={() => setShowDepositModal(true)}
                className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-green-600 to-green-700 px-6 py-4 font-semibold text-white shadow-lg transition-all hover:shadow-green-500/50 hover:scale-105"
              >
                <div className="flex items-center justify-center gap-3">
                  <span className="text-2xl">💵</span>
                  <span>Depositar</span>
                </div>
              </button>
            </div>

            {/* Transactions List */}
            <TransactionList
              transactions={transactions}
              balance={balance}
              onReverseSuccess={loadData}
            />
            </div>
          </main>
        </div>
      </div>

      {/* Modals */}
      {showTransferModal && (
        <TransferModal
          onClose={() => setShowTransferModal(false)}
          onSuccess={handleTransactionSuccess}
        />
      )}
      {showDepositModal && (
        <DepositModal
          onClose={() => setShowDepositModal(false)}
          onSuccess={handleTransactionSuccess}
        />
      )}
    </div>
  )
}
