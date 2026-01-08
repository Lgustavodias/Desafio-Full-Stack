import { test } from '@japa/runner'
import User from '#models/user'
import UserRepository from '../../app/repositories/user_repository.js'

test.group('User Repository - Unit Tests', (group) => {
  group.each.setup(async () => {
    await User.query().delete()
  })

  test('should create user successfully', async ({ assert }) => {
    // Arrange
    const userRepository = new UserRepository()

    // Act
    const user = await userRepository.create({
      email: 'test@example.com',
      password: 'password123',
    })

    // Assert
    await user.refresh()
    assert.exists(user.id)
    assert.equal(user.email, 'test@example.com')
    assert.equal(user.balance, 0)
    assert.exists(user.createdAt)
  })

  test('should find user by email', async ({ assert }) => {
    // Arrange
    const createdUser = await User.create({
      email: 'test@example.com',
      password: 'password123',
      balance: 1000,
    })

    const userRepository = new UserRepository()

    // Act
    const user = await userRepository.showByEmail('test@example.com')

    // Assert
    assert.equal(user.id, createdUser.id)
    assert.equal(user.email, 'test@example.com')
    assert.equal(user.balance, 1000)
  })

  test('should find user by id', async ({ assert }) => {
    // Arrange
    const createdUser = await User.create({
      email: 'test@example.com',
      password: 'password123',
      balance: 500,
    })

    const userRepository = new UserRepository()

    // Act
    const user = await userRepository.findById(createdUser.id)

    // Assert
    assert.equal(user.id, createdUser.id)
    assert.equal(user.email, 'test@example.com')
    assert.equal(user.balance, 500)
  })

  test('should update user balance', async ({ assert }) => {
    // Arrange
    const user = await User.create({
      email: 'test@example.com',
      password: 'password123',
      balance: 1000,
    })

    const userRepository = new UserRepository()

    // Act
    await userRepository.updateBalance(user.id, 1500)

    // Assert
    await user.refresh()
    assert.equal(user.balance, 1500)
  })

  test('should increment user balance', async ({ assert }) => {
    // Arrange
    const user = await User.create({
      email: 'test@example.com',
      password: 'password123',
      balance: 1000,
    })

    const userRepository = new UserRepository()

    // Act
    await userRepository.incrementBalance(user.id, 250)

    // Assert
    await user.refresh()
    assert.equal(user.balance, 1250)
  })

  test('should decrement user balance', async ({ assert }) => {
    // Arrange
    const user = await User.create({
      email: 'test@example.com',
      password: 'password123',
      balance: 1000,
    })

    const userRepository = new UserRepository()

    // Act
    await userRepository.decrementBalance(user.id, 250)

    // Assert
    await user.refresh()
    assert.equal(user.balance, 750)
  })

  test('should handle negative balance after decrement', async ({ assert }) => {
    // Arrange
    const user = await User.create({
      email: 'test@example.com',
      password: 'password123',
      balance: 100,
    })

    const userRepository = new UserRepository()

    // Act
    await userRepository.decrementBalance(user.id, 250)

    // Assert
    await user.refresh()
    assert.equal(user.balance, -150)
  })

  test('should throw error when user email not found', async ({ assert }) => {
    // Arrange
    const userRepository = new UserRepository()

    // Act & Assert
    await assert.rejects(async () => {
      await userRepository.showByEmail('nonexistent@example.com')
    })
  })

  test('should throw error when user id not found', async ({ assert }) => {
    // Arrange
    const userRepository = new UserRepository()

    // Act & Assert
    await assert.rejects(async () => {
      await userRepository.findById('00000000-0000-0000-0000-000000000000')
    })
  })

  test('should handle concurrent balance updates correctly', async ({ assert }) => {
    // Arrange
    const user = await User.create({
      email: 'test@example.com',
      password: 'password123',
      balance: 1000,
    })

    const userRepository = new UserRepository()

    // Act - Simulate concurrent operations
    await Promise.all([
      userRepository.incrementBalance(user.id, 100),
      userRepository.incrementBalance(user.id, 200),
      userRepository.decrementBalance(user.id, 50),
    ])

    // Assert
    await user.refresh()
    // 1000 + 100 + 200 - 50 = 1250
    assert.equal(user.balance, 1250)
  })
})
