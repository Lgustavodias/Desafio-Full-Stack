import { TransactionType } from '../../utils/enums.js'

export class DepositDto {
  amount!: number
  description?: string
  type?: TransactionType
}
