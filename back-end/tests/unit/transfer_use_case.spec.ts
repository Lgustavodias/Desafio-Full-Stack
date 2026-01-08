import { test } from '@japa/runner'
import User from '#models/user'
import TransactionRepository from '../../app/repositories/transaction_repository.js'
import UserRepository from '../../app/repositories/user_repository.js'
import TransferUseCase from '../../app/use_cases/transaction/transfer_use_case.js'
import Transaction from '#models/transaction'
import { TransactionType, TransactionStatus } from '../../app/utils/enums.js'

test.group('Transfer Use Case - Unit Tests', (group) => {
  group.each.setup(async () => {
    await Transaction.query().delete()
    await User.query().delete()
  })

  test('should transfer money successfully between users', async ({ assert }) => {
    // Arrange
    const sender = await User.create({
      email: 'sender@test.com',
      password: 'password123',
      balance: 1000,
    })

    const receiver = await User.create({
      email: 'receiver@test.com',
      password: 'password123',
      balance: 500,
    })

    const userRepository = new UserRepository()
    const transactionRepository = new TransactionRepository()
    const transferUseCase = new TransferUseCase(userRepository, transactionRepository)

    // Act
    const transaction = await transferUseCase.run(
      {
        receiverEmail: receiver.email,
        amount: 250,
        description: 'Test transfer',
      },
      sender.id
    )

    // Assert
    await sender.refresh()
    await receiver.refresh()

    assert.equal(sender.balance, 750)
    assert.equal(receiver.balance, 750)
    assert.equal(transaction.amount, 250)
    assert.equal(transaction.type, TransactionType.TRANSFER)
    assert.equal(transaction.status, TransactionStatus.COMPLETED)
    assert.equal(transaction.senderId, sender.id)
    assert.equal(transaction.receiverId, receiver.id)
  })

  test('should fail when sender has insufficient balance', async ({ assert }) => {
    // Arrange
    const sender = await User.create({
      email: 'sender@test.com',
      password: 'password123',
      balance: 100,
    })

    const receiver = await User.create({
      email: 'receiver@test.com',
      password: 'password123',
      balance: 500,
    })

    const userRepository = new UserRepository()
    const transactionRepository = new TransactionRepository()
    const transferUseCase = new TransferUseCase(userRepository, transactionRepository)

    // Act & Assert
    try {
      await transferUseCase.run(
        {
          receiverEmail: receiver.email,
          amount: 500,
          description: 'Test transfer',
        },
        sender.id
      )
      assert.fail('Deveria ter lançado erro')
    } catch (error: any) {
      assert.equal(error.message, 'Saldo insuficiente para realizar a transferência')
      assert.equal(error.code, 'E_INSUFFICIENT_BALANCE')
    }

    // Verify balances didn't change
    await sender.refresh()
    await receiver.refresh()

    assert.equal(sender.balance, 100)
    assert.equal(receiver.balance, 500)
  })

  test('should fail when trying to transfer to self', async ({ assert }) => {
    // Arrange
    const user = await User.create({
      email: 'user@test.com',
      password: 'password123',
      balance: 1000,
    })

    const userRepository = new UserRepository()
    const transactionRepository = new TransactionRepository()
    const transferUseCase = new TransferUseCase(userRepository, transactionRepository)

    // Act & Assert
    try {
      await transferUseCase.run(
        {
          receiverEmail: user.email,
          amount: 100,
          description: 'Test transfer',
        },
        user.id
      )
      assert.fail('Deveria ter lançado erro')
    } catch (error: any) {
      assert.equal(error.message, 'Você não pode transferir para si mesmo')
      assert.equal(error.code, 'E_INVALID_TRANSFER')
    }

    // Verify balance didn't change
    await user.refresh()
    assert.equal(user.balance, 1000)
  })

  test('should fail when receiver email does not exist', async ({ assert }) => {
    // Arrange
    const sender = await User.create({
      email: 'sender@test.com',
      password: 'password123',
      balance: 1000,
    })

    const userRepository = new UserRepository()
    const transactionRepository = new TransactionRepository()
    const transferUseCase = new TransferUseCase(userRepository, transactionRepository)

    // Act & Assert
    await assert.rejects(async () => {
      await transferUseCase.run(
        {
          receiverEmail: 'nonexistent@test.com',
          amount: 100,
          description: 'Test transfer',
        },
        sender.id
      )
    })

    // Verify balance didn't change
    await sender.refresh()
    assert.equal(sender.balance, 1000)
  })
})
