import { inject } from '@adonisjs/core'
import UserRepository from '../../repositories/user_repository.js'

@inject()
export default class GetBalanceUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async run(userId: string): Promise<{ balance: number }> {
    const user = await this.userRepository.findById(userId)
    return { balance: user.balance }
  }
}
