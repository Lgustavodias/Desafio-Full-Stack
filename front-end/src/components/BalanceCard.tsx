'use client'

import { useState, useEffect } from 'react'

interface BalanceCardProps {
  balance: number
}

export default function BalanceCard({ balance }: BalanceCardProps) {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])
  const formatCurrency = (value: number) => {
    if (!isClient) return 'R$ 0,00'
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value)
  }

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 px-10 py-8 shadow-2xl border border-slate-700/50">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-green-600/10"></div>
      
      <div className="relative space-y-4">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-slate-400">Saldo disponível</p>
          <span className="rounded-full bg-green-500/20 px-3 py-1 text-xs font-semibold text-green-400">
            Atualizado
          </span>
        </div>
        <p className="text-5xl font-bold text-white">{formatCurrency(balance)}</p>
      </div>
      
      <div className="mt-6 flex items-center gap-2 text-sm text-slate-400">
        <svg className="h-4 w-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
        <span>Sua carteira está protegida</span>
      </div>
    </div>
  )
}
