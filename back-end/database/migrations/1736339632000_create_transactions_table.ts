import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'transactions'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.uuid('id').primary()
      table.uuid('sender_id').references('id').inTable('users').onDelete('CASCADE').nullable()
      table.uuid('receiver_id').references('id').inTable('users').onDelete('CASCADE').notNullable()
      table.decimal('amount', 15, 2).notNullable()
      table.enum('type', ['transfer', 'deposit']).notNullable()
      table.enum('status', ['completed', 'reversed']).defaultTo('completed').notNullable()
      table.uuid('reversed_by').references('id').inTable('transactions').nullable()
      table.boolean('is_reversal').defaultTo(false).notNullable()
      table.text('description').nullable()

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
