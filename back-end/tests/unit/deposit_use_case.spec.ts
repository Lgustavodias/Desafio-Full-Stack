import { test } from '@japa/runner'
import User from '#models/user'
import TransactionRepository from '../../app/repositories/transaction_repository.js'
import UserRepository from '../../app/repositories/user_repository.js'
import DepositUseCase from '../../app/use_cases/transaction/deposit_use_case.js'
import Transaction from '#models/transaction'
import { TransactionType, TransactionStatus } from '../../app/utils/enums.js'

test.group('Deposit Use Case - Unit Tests', (group) => {
  group.each.setup(async () => {
    await Transaction.query().delete()
    await User.query().delete()
  })

  test('should deposit money successfully to user account', async ({ assert }) => {
    // Arrange
    const user = await User.create({
      email: 'user@test.com',
      password: 'password123',
      balance: 0,
    })

    const userRepository = new UserRepository()
    const transactionRepository = new TransactionRepository()
    const depositUseCase = new DepositUseCase(userRepository, transactionRepository)

    // Act
    const transaction = await depositUseCase.run(
      {
        amount: 500,
        description: 'Test deposit',
      },
      user.id
    )

    // Assert
    await user.refresh()

    assert.equal(user.balance, 500)
    assert.equal(transaction.amount, 500)
    assert.equal(transaction.type, TransactionType.DEPOSIT)
    assert.equal(transaction.status, TransactionStatus.COMPLETED)
    assert.isNull(transaction.senderId)
    assert.equal(transaction.receiverId, user.id)
  })

  test('should handle negative balance correctly on deposit', async ({ assert }) => {
    // Arrange
    const user = await User.create({
      email: 'user@test.com',
      password: 'password123',
      balance: -100,
    })

    const userRepository = new UserRepository()
    const transactionRepository = new TransactionRepository()
    const depositUseCase = new DepositUseCase(userRepository, transactionRepository)

    // Act
    const transaction = await depositUseCase.run(
      {
        amount: 200,
        description: 'Test deposit with negative balance',
      },
      user.id
    )

    // Assert
    await user.refresh()

    // -100 + 200 = 100
    assert.equal(user.balance, 100)
    assert.equal(transaction.amount, 200)
  })

  test('should add to positive balance correctly', async ({ assert }) => {
    // Arrange
    const user = await User.create({
      email: 'user@test.com',
      password: 'password123',
      balance: 300,
    })

    const userRepository = new UserRepository()
    const transactionRepository = new TransactionRepository()
    const depositUseCase = new DepositUseCase(userRepository, transactionRepository)

    // Act
    await depositUseCase.run(
      {
        amount: 200,
        description: 'Test deposit',
      },
      user.id
    )

    // Assert
    await user.refresh()
    assert.equal(user.balance, 500)
  })

  test('should handle decimal amounts correctly', async ({ assert }) => {
    // Arrange
    const user = await User.create({
      email: 'user@test.com',
      password: 'password123',
      balance: 0,
    })

    const userRepository = new UserRepository()
    const transactionRepository = new TransactionRepository()
    const depositUseCase = new DepositUseCase(userRepository, transactionRepository)

    // Act
    await depositUseCase.run(
      {
        amount: 123.45,
        description: 'Test decimal deposit',
      },
      user.id
    )

    // Assert
    await user.refresh()
    assert.equal(user.balance, 123.45)
  })
})
