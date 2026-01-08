import { test } from '@japa/runner'
import { ApiClient } from '@japa/api-client'
import User from '#models/user'

test.group('Auth - Integration Tests', (group) => {
  let client: ApiClient

  group.each.setup(async ({ context }) => {
    client = context.client
    await User.query().delete()
  })

  test('POST /development/auth/signUp should create user and return token', async ({ assert }) => {
    const response = await client.post('/development/auth/signUp').json({
      email: 'newuser@test.com',
      password: 'password123',
    })

    response.assertStatus(201)
    assert.exists(response.body().token)
    assert.exists(response.body().id)
    assert.equal(response.body().token.type, 'bearer')

    // Verify user was created in database
    const user = await User.findBy('email', 'newuser@test.com')
    assert.isNotNull(user)
  })

  test('POST /development/auth/signUp should fail with invalid email', async () => {
    const response = await client.post('/development/auth/signUp').json({
      email: 'invalid-email',
      password: 'password123',
    })

    response.assertStatus(422)
  })

  test('POST /development/auth/signUp should fail with duplicate email', async () => {
    await User.create({
      email: 'existing@test.com',
      password: 'password123',
    })

    const response = await client.post('/development/auth/signUp').json({
      email: 'existing@test.com',
      password: 'password123',
    })

    response.assertStatus(422)
  })

  test('POST /development/auth/signIn should authenticate user and return token', async ({
    assert,
  }) => {
    // Create user first
    await client.post('/development/auth/signUp').json({
      email: 'user@test.com',
      password: 'password123',
    })

    // Sign in
    const response = await client.post('/development/auth/signIn').json({
      email: 'user@test.com',
      password: 'password123',
    })

    response.assertStatus(200)
    assert.exists(response.body().token)
    assert.exists(response.body().id)
    assert.equal(response.body().token.type, 'bearer')
  })

  test('POST /development/auth/signIn should fail with wrong password', async () => {
    await User.create({
      email: 'user@test.com',
      password: 'password123',
    })

    const response = await client.post('/development/auth/signIn').json({
      email: 'user@test.com',
      password: 'wrongpassword',
    })

    response.assertStatus(400)
  })

  test('POST /development/auth/signIn should fail with non-existent user', async () => {
    const response = await client.post('/development/auth/signIn').json({
      email: 'nonexistent@test.com',
      password: 'password123',
    })

    response.assertStatus(422)
  })
})
22
