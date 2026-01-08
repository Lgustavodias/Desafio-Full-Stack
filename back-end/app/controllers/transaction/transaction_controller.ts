import { inject } from '@adonisjs/core'
import type { HttpContext } from '@adonisjs/core/http'
import {
  transferValidator,
  depositValidator,
  reverseTransactionValidator,
} from '#validators/transaction_validator'
import TransferUseCase from '../../use_cases/transaction/transfer_use_case.js'
import DepositUseCase from '../../use_cases/transaction/deposit_use_case.js'
import ReverseTransactionUseCase from '../../use_cases/transaction/reverse_transaction_use_case.js'
import GetTransactionsUseCase from '../../use_cases/transaction/get_transactions_use_case.js'
import GetBalanceUseCase from '../../use_cases/transaction/get_balance_use_case.js'

@inject()
export default class TransactionController {
  constructor(
    protected transferUseCase: TransferUseCase,
    protected depositUseCase: DepositUseCase,
    protected reverseTransactionUseCase: ReverseTransactionUseCase,
    protected getTransactionsUseCase: GetTransactionsUseCase,
    protected getBalanceUseCase: GetBalanceUseCase
  ) {}

  /**
   * Realiza uma transferência de dinheiro entre usuários
   */
  async transfer({ request, response, auth }: HttpContext) {
    const transferDto = await request.validateUsing(transferValidator)
    const userId = auth.user!.id
    const transaction = await this.transferUseCase.run(transferDto, userId)
    return response.created({
      message: 'Transferência realizada com sucesso',
      data: transaction,
    })
  }

  /**
   * Realiza um depósito na conta do usuário
   */
  async deposit({ request, response, auth }: HttpContext) {
    const depositDto = await request.validateUsing(depositValidator)
    const userId = auth.user!.id
    const transaction = await this.depositUseCase.run(depositDto, userId)
    return response.created({
      message: 'Depósito realizado com sucesso',
      data: transaction,
    })
  }

  /**
   * Reverte uma transação
   */
  async reverse({ request, response, auth }: HttpContext) {
    const reverseDto = await request.validateUsing(reverseTransactionValidator)
    const userId = auth.user!.id
    const transaction = await this.reverseTransactionUseCase.run(reverseDto, userId)
    return response.ok({
      message: 'Transação revertida com sucesso',
      data: transaction,
    })
  }

  /**
   * Lista todas as transações do usuário
   */
  async index({ response, auth }: HttpContext) {
    const userId = auth.user!.id
    const transactions = await this.getTransactionsUseCase.run(userId)
    return response.ok({
      data: transactions,
    })
  }

  /**
   * Retorna o saldo atual do usuário
   */
  async balance({ response, auth }: HttpContext) {
    const userId = auth.user!.id
    const balance = await this.getBalanceUseCase.run(userId)
    return response.ok({
      data: balance,
    })
  }
}
