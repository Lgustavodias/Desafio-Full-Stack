import { inject } from '@adonisjs/core'
import TransactionRepository from '../../repositories/transaction_repository.js'
import Transaction from '#models/transaction'

@inject()
export default class GetTransactionsUseCase {
  constructor(private readonly transactionRepository: TransactionRepository) {}

  async run(userId: string): Promise<Transaction[]> {
    return await this.transactionRepository.findByUserId(userId)
  }
}
