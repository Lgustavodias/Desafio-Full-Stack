import { DateTime } from 'luxon'
import { column } from '@adonisjs/lucid/orm'
import UuidBase from './base/uuid_base.js'
import hash from '@adonisjs/core/services/hash'
import { DbAccessTokensProvider } from '@adonisjs/auth/access_tokens'
import { withAuthFinder } from '@adonisjs/auth'
import { compose } from '@adonisjs/core/helpers'

const AuthFinder = withAuthFinder(() => hash.use('scrypt'), {
  uids: ['email'],
  passwordColumnName: 'password',
})

export default class User extends compose(UuidBase, AuthFinder) {
  @column()
  declare email: string

  @column()
  declare password: string

  @column({
    prepare: (value) => value,
    consume: (value) => (value ? Number(value) : 0),
  })
  declare balance: number

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  static authTokens = DbAccessTokensProvider.forModel(User)
}
