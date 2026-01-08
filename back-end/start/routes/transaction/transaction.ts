import router from '@adonisjs/core/services/router'
import { middleware } from '#start/kernel'

const TransactionController = () => import('#controllers/transaction/transaction_controller')

router
  .group(() => {
    router.post('transfer', [TransactionController, 'transfer'])
    router.post('deposit', [TransactionController, 'deposit'])
    router.post('reverse', [TransactionController, 'reverse'])
    router.get('transactions', [TransactionController, 'index'])
    router.get('balance', [TransactionController, 'balance'])
  })
  .prefix('/development')
  .use(middleware.auth())
