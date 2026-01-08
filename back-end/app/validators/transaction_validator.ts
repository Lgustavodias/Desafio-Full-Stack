import vine from '@vinejs/vine'

export const transferValidator = vine.compile(
  vine.object({
    receiverEmail: vine
      .string()
      .trim()
      .email()
      .exists(async (db, value) => {
        const result = await db.from('users').where('email', value)
        return result.length > 0
      }),
    amount: vine.number().min(0.01).decimal([0, 2]),
    description: vine.string().trim().optional(),
  })
)

export const depositValidator = vine.compile(
  vine.object({
    amount: vine.number().min(0.01).decimal([0, 2]),
    description: vine.string().trim().optional(),
  })
)

export const reverseTransactionValidator = vine.compile(
  vine.object({
    transactionId: vine
      .string()
      .trim()
      .uuid()
      .exists(async (db, value) => {
        const result = await db.from('transactions').where('id', value).where('status', 'completed')
        return result.length > 0
      }),
    reason: vine.string().trim().optional(),
  })
)
