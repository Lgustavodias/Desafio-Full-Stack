import { test } from '@japa/runner'
import { ApiClient } from '@japa/api-client'
import User from '#models/user'
import Transaction from '#models/transaction'
import { TransactionType, TransactionStatus } from '../../app/utils/enums.js'

test.group('Transaction - Integration Tests', (group) => {
  let client: ApiClient
  let authToken: string
  let userId: string

  group.each.setup(async ({ context }) => {
    client = context.client
    await Transaction.query().delete()
    await User.query().delete()

    // Create and authenticate user
    const signUpResponse = await client.post('/development/auth/signUp').json({
      email: 'testuser@test.com',
      password: 'password123',
    })

    authToken = signUpResponse.body().token.token
    userId = signUpResponse.body().id
  })

  test('POST /development/transfer should transfer money successfully', async ({ assert }) => {
    // Create receiver
    const receiver = await User.create({
      email: 'receiver@test.com',
      password: 'password123',
      balance: 0,
    })

    // Add balance to sender
    await User.query().where('id', userId).update({ balance: 1000 })

    const response = await client.post('/development/transfer').bearerToken(authToken).json({
      receiverEmail: 'receiver@test.com',
      amount: 250,
      description: 'Test transfer',
    })

    response.assertStatus(201)
    assert.equal(response.body().data.amount, 250)
    assert.equal(response.body().data.type, TransactionType.TRANSFER)
    assert.equal(response.body().data.status, TransactionStatus.COMPLETED)

    // Verify balances updated
    const sender = await User.findOrFail(userId)
    await receiver.refresh()
    assert.equal(sender.balance, 750)
    assert.equal(receiver.balance, 250)
  })

  test('POST /development/transfer should fail without authentication', async () => {
    const response = await client.post('/development/transfer').json({
      receiverEmail: 'receiver@test.com',
      amount: 100,
      description: 'Test',
    })

    response.assertStatus(401)
  })

  test('POST /development/transfer should fail with insufficient balance', async ({ assert }) => {
    await User.create({
      email: 'receiver@test.com',
      password: 'password123',
    })

    const response = await client.post('/development/transfer').bearerToken(authToken).json({
      receiverEmail: 'receiver@test.com',
      amount: 1000,
      description: 'Test transfer',
    })

    response.assertStatus(400)
    // Verify error message exists
    assert.exists(response.body().message)
  })

  test('POST /development/transfer should fail when transferring to self', async ({ assert }) => {
    await User.query().where('id', userId).update({ balance: 1000 })

    const response = await client.post('/development/transfer').bearerToken(authToken).json({
      receiverEmail: 'testuser@test.com',
      amount: 100,
      description: 'Test transfer',
    })

    response.assertStatus(400)
    // Verify error message exists
    assert.exists(response.body().message)
  })

  test('POST /development/transfer should fail with invalid email', async () => {
    await User.query().where('id', userId).update({ balance: 1000 })

    const response = await client.post('/development/transfer').bearerToken(authToken).json({
      receiverEmail: 'nonexistent@test.com',
      amount: 100,
      description: 'Test transfer',
    })

    response.assertStatus(422)
  })

  test('POST /development/deposit should deposit money successfully', async ({ assert }) => {
    const response = await client.post('/development/deposit').bearerToken(authToken).json({
      amount: 500,
      description: 'Test deposit',
    })

    response.assertStatus(201)
    assert.equal(response.body().data.amount, 500)
    assert.equal(response.body().data.type, TransactionType.DEPOSIT)

    // Verify balance updated
    const user = await User.findOrFail(userId)
    assert.equal(user.balance, 500)
  })

  test('POST /development/deposit should handle negative balance correctly', async ({ assert }) => {
    // Set negative balance
    await User.query().where('id', userId).update({ balance: -100 })

    const response = await client.post('/development/deposit').bearerToken(authToken).json({
      amount: 200,
      description: 'Test deposit',
    })

    response.assertStatus(201)

    // Verify balance: -100 + 200 = 100
    const user = await User.findOrFail(userId)
    assert.equal(user.balance, 100)
  })

  test('POST /development/reverse should reverse transfer successfully', async ({ assert }) => {
    // Create receiver and make transfer
    const receiver = await User.create({
      email: 'receiver@test.com',
      password: 'password123',
      balance: 0,
    })

    await User.query().where('id', userId).update({ balance: 1000 })

    const transferResponse = await client
      .post('/development/transfer')
      .bearerToken(authToken)
      .json({
        receiverEmail: 'receiver@test.com',
        amount: 250,
        description: 'Test transfer',
      })

    const transactionId = transferResponse.body().data.id

    // Reverse the transaction
    const response = await client.post('/development/reverse').bearerToken(authToken).json({
      transactionId: transactionId,
      reason: 'Test reversal',
    })

    response.assertStatus(200)

    // Verify balances restored
    const sender = await User.findOrFail(userId)
    await receiver.refresh()
    assert.equal(sender.balance, 1000)
    assert.equal(receiver.balance, 0)

    // Verify original transaction marked as reversed
    const originalTransaction = await Transaction.findOrFail(transactionId)
    assert.equal(originalTransaction.status, TransactionStatus.REVERSED)
  })

  test('POST /development/reverse should reverse deposit successfully', async ({ assert }) => {
    const depositResponse = await client.post('/development/deposit').bearerToken(authToken).json({
      amount: 300,
      description: 'Test deposit',
    })

    const transactionId = depositResponse.body().data.id

    const response = await client.post('/development/reverse').bearerToken(authToken).json({
      transactionId: transactionId,
      reason: 'Test reversal',
    })

    response.assertStatus(200)

    // Verify balance restored to 0
    const user = await User.findOrFail(userId)
    assert.equal(user.balance, 0)
  })

  test('POST /development/reverse should fail for already reversed transaction', async ({}) => {
    const depositResponse = await client.post('/development/deposit').bearerToken(authToken).json({
      amount: 100,
      description: 'Test deposit',
    })

    const transactionId = depositResponse.body().data.id

    // Reverse once
    await client.post('/development/reverse').bearerToken(authToken).json({
      transactionId: transactionId,
      reason: 'First reversal',
    })

    // Try to reverse again
    const response = await client.post('/development/reverse').bearerToken(authToken).json({
      transactionId: transactionId,
      reason: 'Second reversal',
    })

    response.assertStatus(422)
  })

  test('POST /development/reverse should fail when user is not participant', async () => {
    // Create another user and their transaction
    const otherUser = await User.create({
      email: 'other@test.com',
      password: 'password123',
      balance: 500,
    })

    const transaction = await Transaction.create({
      senderId: null,
      receiverId: otherUser.id,
      amount: 100,
      type: TransactionType.DEPOSIT,
      status: TransactionStatus.COMPLETED,
      description: 'Other user deposit',
    })

    // Try to reverse with different user
    const response = await client.post('/development/reverse').bearerToken(authToken).json({
      transactionId: transaction.id,
      reason: 'Unauthorized reversal',
    })

    response.assertStatus(403)
  })

  test('GET /development/transactions should list user transactions', async ({ assert }) => {
    // Create some transactions
    await User.query().where('id', userId).update({ balance: 1000 })

    await client.post('/development/deposit').bearerToken(authToken).json({
      amount: 100,
      description: 'Deposit 1',
    })

    await client.post('/development/deposit').bearerToken(authToken).json({
      amount: 200,
      description: 'Deposit 2',
    })

    const response = await client.get('/development/transactions').bearerToken(authToken)

    response.assertStatus(200)
    assert.isArray(response.body().data)
    assert.lengthOf(response.body().data, 2)
    assert.equal(response.body().data[0].amount, 200) // Most recent first
    assert.equal(response.body().data[1].amount, 100)
  })

  test('GET /development/transactions should require authentication', async () => {
    const response = await client.get('/development/transactions')

    response.assertStatus(401)
  })

  test('GET /development/balance should return user balance', async ({ assert }) => {
    await User.query().where('id', userId).update({ balance: 1500 })

    const response = await client.get('/development/balance').bearerToken(authToken)

    response.assertStatus(200)
    assert.equal(response.body().data.balance, 1500)
  })

  test('GET /development/balance should require authentication', async () => {
    const response = await client.get('/development/balance')

    response.assertStatus(401)
  })

  test('should validate decimal amounts in transfer', async () => {
    await User.create({
      email: 'receiver@test.com',
      password: 'password123',
    })

    await User.query().where('id', userId).update({ balance: 1000 })

    const response = await client.post('/development/transfer').bearerToken(authToken).json({
      receiverEmail: 'receiver@test.com',
      amount: 99.99,
      description: 'Decimal transfer',
    })

    response.assertStatus(201)
  })

  test('should fail with negative amount', async () => {
    const response = await client.post('/development/deposit').bearerToken(authToken).json({
      amount: -100,
      description: 'Negative deposit',
    })

    response.assertStatus(422)
  })

  test('should fail with zero amount', async () => {
    const response = await client.post('/development/deposit').bearerToken(authToken).json({
      amount: 0,
      description: 'Zero deposit',
    })

    response.assertStatus(422)
  })
})
