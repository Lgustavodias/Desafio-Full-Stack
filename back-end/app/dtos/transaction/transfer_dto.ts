import { TransactionType } from '../../utils/enums.js'

export class TransferDto {
  receiverEmail!: string
  amount!: number
  description?: string
  type?: TransactionType
}
