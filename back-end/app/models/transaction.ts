import { DateTime } from 'luxon'
import { column, belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import UuidBase from './base/uuid_base.js'
import User from './user.js'
import { TransactionType, TransactionStatus } from '../utils/enums.js'

export default class Transaction extends UuidBase {
  @column()
  declare senderId: string | null

  @column()
  declare receiverId: string

  @column()
  declare amount: number

  @column()
  declare type: TransactionType

  @column()
  declare status: TransactionStatus

  @column()
  declare reversedBy: string | null

  @column()
  declare isReversal: boolean

  @column()
  declare description: string | null

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @belongsTo(() => User, {
    foreignKey: 'senderId',
  })
  declare sender: BelongsTo<typeof User>

  @belongsTo(() => User, {
    foreignKey: 'receiverId',
  })
  declare receiver: BelongsTo<typeof User>
}
