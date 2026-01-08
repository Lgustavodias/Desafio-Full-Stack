import { inject } from '@adonisjs/core'
import UserRepository from '../../repositories/user_repository.js'
import TransactionRepository from '../../repositories/transaction_repository.js'
import { ReverseTransactionDto } from '../../dtos/transaction/reverse_transaction_dto.js'
import db from '@adonisjs/lucid/services/db'
import ApplicationException from '../../exceptions/application_exception.js'
import { TransactionStatus, TransactionType } from '../../utils/enums.js'
import Transaction from '#models/transaction'

@inject()
export default class ReverseTransactionUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly transactionRepository: TransactionRepository
  ) {}

  async run(reverseDto: ReverseTransactionDto, userId: string): Promise<Transaction> {
    // Usar transação do banco de dados para garantir consistência
    const trx = await db.transaction()

    try {
      // Buscar a transação original com lock pessimista
      const originalTransaction = await this.transactionRepository.findById(
        reverseDto.transactionId,
        trx
      )

      // Verificar se a transação já foi revertida
      if (originalTransaction.status === TransactionStatus.REVERSED) {
        throw new ApplicationException('Esta transação já foi revertida', {
          status: 422,
          code: 'E_TRANSACTION_ALREADY_REVERSED',
        })
      }

      // Verificar se a transação é uma reversão (não pode reverter uma reversão)
      if (originalTransaction.isReversal) {
        throw new ApplicationException(
          'Não é possível reverter uma transação que já foi revertida',
          {
            status: 422,
            code: 'E_CANNOT_REVERSE_REVERSAL',
          }
        )
      }

      // Verificar se o usuário é participante da transação
      const isParticipant =
        originalTransaction.senderId === userId || originalTransaction.receiverId === userId

      if (!isParticipant) {
        throw new ApplicationException('Você não tem permissão para reverter esta transação', {
          status: 403,
          code: 'E_UNAUTHORIZED_REVERSAL',
        })
      }

      // Criar transação de reversão (invertida)
      const reversalTransaction = await Transaction.create({
        senderId: originalTransaction.receiverId,
        receiverId: originalTransaction.senderId || originalTransaction.receiverId,
        amount: originalTransaction.amount,
        type: originalTransaction.type,
        status: TransactionStatus.COMPLETED,
        isReversal: true,
        description: reverseDto.reason || `Reversão da transação ${originalTransaction.id}`,
      })

      // Reverter os saldos
      if (originalTransaction.type === TransactionType.TRANSFER) {
        // Para transferências, devolver o dinheiro ao remetente
        await this.userRepository.incrementBalance(
          originalTransaction.senderId!,
          originalTransaction.amount
        )
        await this.userRepository.decrementBalance(
          originalTransaction.receiverId,
          originalTransaction.amount
        )
      } else if (originalTransaction.type === TransactionType.DEPOSIT) {
        // Para depósitos, remover o valor do usuário
        await this.userRepository.decrementBalance(
          originalTransaction.receiverId,
          originalTransaction.amount
        )
      }

      // Marcar a transação original como revertida
      await this.transactionRepository.markAsReversed(
        originalTransaction.id,
        reversalTransaction.id,
        trx
      )

      await trx.commit()

      return reversalTransaction
    } catch (error) {
      await trx.rollback()
      throw error
    }
  }
}
