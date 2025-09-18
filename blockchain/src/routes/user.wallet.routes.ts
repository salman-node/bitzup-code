import express from 'express';
const router = express.Router();
import { verifyUser } from '../middleware/authentication';
import { ApirateLimiter } from '../middleware/rateLimiter';
import {
  getBuySellBalance,
  getAllCurrenciesBalance,
  getAllNetwork,
  getDepositWithdrawList,
  getAllBuySellOrder,
  getSymbolFunds,
  getUserWalletAddress,
  getCurrencyBalance,
  getAllCurrenciesSymbol
} from '../controller/user.wallet.controller';


router.route('/get-buy-sell-balance').post(ApirateLimiter, [verifyUser], getBuySellBalance);
router.route('/get-currency-balance').get(ApirateLimiter, [verifyUser], getCurrencyBalance);
router
  .route('/get-all-currencies-balance')
  .post(ApirateLimiter, [verifyUser], getAllCurrenciesBalance);
router
  .route('/get-deposit-withdraw-asset')
  .get(ApirateLimiter, [verifyUser], getDepositWithdrawList);
router.get('/get-all-networks', ApirateLimiter, verifyUser, getAllNetwork)
router.post('/get-user-walletAddress', ApirateLimiter, verifyUser, getUserWalletAddress)

router.route('/get-all-buy-sell-order').post(ApirateLimiter, [verifyUser], getAllBuySellOrder);
router.route('/get-symbol-funds').post(ApirateLimiter, [verifyUser], getSymbolFunds);
router.route('/get-all-currencies-symbol').get(ApirateLimiter, getAllCurrenciesSymbol);


export { router as userWalletRouter };
