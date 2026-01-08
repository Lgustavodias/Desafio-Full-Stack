import { inject } from '@adonisjs/core'
import UserRepository from '../../repositories/user_repository.js'
import TransactionRepository from '../../repositories/transaction_repository.js'
import { TransferDto } from '../../dtos/transaction/transfer_dto.js'
import db from '@adonisjs/lucid/services/db'
import ApplicationException from '../../exceptions/application_exception.js'
import Transaction from '#models/transaction'

@inject()
export default class TransferUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly transactionRepository: TransactionRepository
  ) {}

  async run(transferDto: TransferDto, senderId: string): Promise<Transaction> {
    // Usar transação do banco de dados para garantir consistência
    const trx = await db.transaction()

    try {
      // Buscar remetente e validar saldo
      const sender = await this.userRepository.findById(senderId)

      // Buscar destinatário pelo email
      const receiver = await this.userRepository.showByEmail(transferDto.receiverEmail)

      // Validar que não está transferindo para si mesmo
      if (senderId === receiver.id) {
        throw new ApplicationException('Você não pode transferir para si mesmo', {
          status: 400,
          code: 'E_INVALID_TRANSFER',
        })
      }

      if (sender.balance < transferDto.amount) {
        throw new ApplicationException('Saldo insuficiente para realizar a transferência', {
          status: 400,
          code: 'E_INSUFFICIENT_BALANCE',
        })
      }

      // Atualizar saldos
      await this.userRepository.decrementBalance(senderId, transferDto.amount)
      await this.userRepository.incrementBalance(receiver.id, transferDto.amount)

      // Criar registro da transação com o ID do destinatário
      const transactionData = {
        ...transferDto,
        receiverId: receiver.id,
      }
      const transaction = await this.transactionRepository.create(transactionData as any, senderId)

      await trx.commit()

      return transaction
    } catch (error) {
      await trx.rollback()
      throw error
    }
  }
}
