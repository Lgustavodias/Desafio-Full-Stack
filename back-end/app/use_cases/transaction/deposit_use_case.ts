import { inject } from '@adonisjs/core'
import UserRepository from '../../repositories/user_repository.js'
import TransactionRepository from '../../repositories/transaction_repository.js'
import { DepositDto } from '../../dtos/transaction/deposit_dto.js'
import db from '@adonisjs/lucid/services/db'
import Transaction from '#models/transaction'

@inject()
export default class DepositUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly transactionRepository: TransactionRepository
  ) {}

  async run(depositDto: DepositDto, userId: string): Promise<Transaction> {
    // Usar transação do banco de dados para garantir consistência
    const trx = await db.transaction()

    try {
      // Buscar usuário e verificar se o saldo está negativo
      const user = await this.userRepository.findById(userId)

      // Se o saldo está negativo, adicionar o valor ao saldo
      // Se o saldo está positivo ou zero, apenas incrementar
      if (user.balance < 0) {
        const newBalance = user.balance + depositDto.amount
        await this.userRepository.updateBalance(userId, newBalance)
      } else {
        await this.userRepository.incrementBalance(userId, depositDto.amount)
      }

      // Criar registro da transação
      const transaction = await this.transactionRepository.create(depositDto, userId)

      await trx.commit()

      return transaction
    } catch (error) {
      await trx.rollback()
      throw error
    }
  }
}
