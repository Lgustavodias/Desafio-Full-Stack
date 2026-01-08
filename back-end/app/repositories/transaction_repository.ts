import { TransferDto } from '../dtos/transaction/transfer_dto.js'
import { DepositDto } from '../dtos/transaction/deposit_dto.js'
import User from '#models/user'
import Transaction from '#models/transaction'
import { TransactionStatus } from '../utils/enums.js'
import { TransactionClientContract } from '@adonisjs/lucid/types/database'

export default class TransactionRepository {
  async create(
    transactionDto: TransferDto | DepositDto | any,
    senderId?: string
  ): Promise<Transaction> {
    const data: any = {
      amount: transactionDto.amount,
      type: 'receiverId' in transactionDto ? 'transfer' : 'deposit',
      description: transactionDto.description,
      status: TransactionStatus.COMPLETED,
      isReversal: false,
    }

    if ('receiverId' in transactionDto) {
      data.receiverId = transactionDto.receiverId
      data.senderId = senderId
    } else {
      data.receiverId = senderId
      data.senderId = null
    }

    return await Transaction.create(data)
  }

  async findById(transactionId: string, trx?: TransactionClientContract): Promise<Transaction> {
    const query = Transaction.query()
      .where('id', transactionId)
      .preload('sender')
      .preload('receiver')

    if (trx) {
      query.useTransaction(trx).forUpdate()
    }

    return await query.firstOrFail()
  }

  async findByUserId(userId: string): Promise<Transaction[]> {
    return await Transaction.query()
      .where('sender_id', userId)
      .orWhere('receiver_id', userId)
      .preload('sender')
      .preload('receiver')
      .orderBy('created_at', 'desc')
  }

  async markAsReversed(
    transactionId: string,
    reversalTransactionId: string,
    trx?: TransactionClientContract
  ): Promise<void> {
    const query = Transaction.query().where('id', transactionId)

    if (trx) {
      query.useTransaction(trx)
    }

    await query.update({
      status: TransactionStatus.REVERSED,
      reversedBy: reversalTransactionId,
    })
  }

  async getBalance(userId: string): Promise<number> {
    const user = await this.getUserWithBalance(userId)
    return user.balance
  }

  private async getUserWithBalance(userId: string) {
    return await User.findOrFail(userId)
  }
}
