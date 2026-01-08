import { test } from '@japa/runner'
import User from '#models/user'
import TransactionRepository from '../../app/repositories/transaction_repository.js'
import UserRepository from '../../app/repositories/user_repository.js'
import ReverseTransactionUseCase from '../../app/use_cases/transaction/reverse_transaction_use_case.js'
import Transaction from '#models/transaction'
import { TransactionType, TransactionStatus } from '../../app/utils/enums.js'

test.group('Reverse Transaction Use Case - Unit Tests', (group) => {
  group.each.setup(async () => {
    await Transaction.query().delete()
    await User.query().delete()
  })

  test('should reverse a transfer transaction successfully', async ({ assert }) => {
    // Arrange
    const sender = await User.create({
      email: 'sender@test.com',
      password: 'password123',
      balance: 750,
    })

    const receiver = await User.create({
      email: 'receiver@test.com',
      password: 'password123',
      balance: 750,
    })

    const originalTransaction = await Transaction.create({
      senderId: sender.id,
      receiverId: receiver.id,
      amount: 250,
      type: TransactionType.TRANSFER,
      status: TransactionStatus.COMPLETED,
      description: 'Original transfer',
    })

    const userRepository = new UserRepository()
    const transactionRepository = new TransactionRepository()
    const reverseUseCase = new ReverseTransactionUseCase(userRepository, transactionRepository)

    // Act
    const reversalTransaction = await reverseUseCase.run(
      {
        transactionId: originalTransaction.id,
        reason: 'Test reversal',
      },
      sender.id
    )

    // Assert
    await sender.refresh()
    await receiver.refresh()
    await originalTransaction.refresh()

    // Balances should be restored
    assert.equal(sender.balance, 1000)
    assert.equal(receiver.balance, 500)

    // Original transaction should be marked as reversed
    assert.equal(originalTransaction.status, TransactionStatus.REVERSED)
    assert.equal(originalTransaction.reversedBy, reversalTransaction.id)

    // Reversal transaction should be created
    assert.equal(reversalTransaction.type, TransactionType.TRANSFER)
    assert.equal(reversalTransaction.status, TransactionStatus.COMPLETED)
    assert.equal(reversalTransaction.amount, 250)
  })

  test('should reverse a deposit transaction successfully', async ({ assert }) => {
    // Arrange
    const user = await User.create({
      email: 'user@test.com',
      password: 'password123',
      balance: 500,
    })

    const originalTransaction = await Transaction.create({
      senderId: null,
      receiverId: user.id,
      amount: 500,
      type: TransactionType.DEPOSIT,
      status: TransactionStatus.COMPLETED,
      description: 'Original deposit',
    })

    const userRepository = new UserRepository()
    const transactionRepository = new TransactionRepository()
    const reverseUseCase = new ReverseTransactionUseCase(userRepository, transactionRepository)

    // Act
    await reverseUseCase.run(
      {
        transactionId: originalTransaction.id,
        reason: 'Test reversal',
      },
      user.id
    )

    // Assert
    await user.refresh()
    await originalTransaction.refresh()

    // Balance should be reduced
    assert.equal(user.balance, 0)

    // Original transaction should be marked as reversed
    assert.equal(originalTransaction.status, TransactionStatus.REVERSED)
  })

  test('should fail when transaction is already reversed', async ({ assert }) => {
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

    const transaction = await Transaction.create({
      senderId: sender.id,
      receiverId: receiver.id,
      amount: 250,
      type: TransactionType.TRANSFER,
      status: TransactionStatus.REVERSED,
      description: 'Already reversed',
    })

    const userRepository = new UserRepository()
    const transactionRepository = new TransactionRepository()
    const reverseUseCase = new ReverseTransactionUseCase(userRepository, transactionRepository)

    // Act & Assert
    try {
      await reverseUseCase.run(
        {
          transactionId: transaction.id,
          reason: 'Test reversal',
        },
        sender.id
      )
      assert.fail('Should have thrown an error')
    } catch (error: any) {
      assert.equal(error.message, 'Esta transação já foi revertida')
      assert.equal(error.code, 'E_TRANSACTION_ALREADY_REVERSED')
    }
  })

  test('should fail when user is not participant of transaction', async ({ assert }) => {
    // Arrange
    const sender = await User.create({
      email: 'sender@test.com',
      password: 'password123',
      balance: 750,
    })

    const receiver = await User.create({
      email: 'receiver@test.com',
      password: 'password123',
      balance: 750,
    })

    const otherUser = await User.create({
      email: 'other@test.com',
      password: 'password123',
      balance: 1000,
    })

    const transaction = await Transaction.create({
      senderId: sender.id,
      receiverId: receiver.id,
      amount: 250,
      type: TransactionType.TRANSFER,
      status: TransactionStatus.COMPLETED,
      description: 'Transfer',
    })

    const userRepository = new UserRepository()
    const transactionRepository = new TransactionRepository()
    const reverseUseCase = new ReverseTransactionUseCase(userRepository, transactionRepository)

    // Act & Assert
    try {
      await reverseUseCase.run(
        {
          transactionId: transaction.id,
          reason: 'Test reversal',
        },
        otherUser.id
      )
      assert.fail('Should have thrown an error')
    } catch (error: any) {
      assert.equal(error.message, 'Você não tem permissão para reverter esta transação')
      assert.equal(error.code, 'E_UNAUTHORIZED_REVERSAL')
    }

    // Verify balances didn't change
    await sender.refresh()
    await receiver.refresh()
    assert.equal(sender.balance, 750)
    assert.equal(receiver.balance, 750)
  })

  test('should allow receiver to reverse transaction', async ({ assert }) => {
    // Arrange
    const sender = await User.create({
      email: 'sender@test.com',
      password: 'password123',
      balance: 750,
    })

    const receiver = await User.create({
      email: 'receiver@test.com',
      password: 'password123',
      balance: 750,
    })

    const transaction = await Transaction.create({
      senderId: sender.id,
      receiverId: receiver.id,
      amount: 250,
      type: TransactionType.TRANSFER,
      status: TransactionStatus.COMPLETED,
      description: 'Transfer',
    })

    const userRepository = new UserRepository()
    const transactionRepository = new TransactionRepository()
    const reverseUseCase = new ReverseTransactionUseCase(userRepository, transactionRepository)

    // Act - Receiver reversing the transaction
    await reverseUseCase.run(
      {
        transactionId: transaction.id,
        reason: 'Receiver initiated reversal',
      },
      receiver.id
    )

    // Assert
    await sender.refresh()
    await receiver.refresh()
    await transaction.refresh()

    assert.equal(sender.balance, 1000)
    assert.equal(receiver.balance, 500)
    assert.equal(transaction.status, TransactionStatus.REVERSED)
  })
})
