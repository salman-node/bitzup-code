"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userWalletRouter = void 0;
const express_1 = __importDefault(require("express"));
const router = express_1.default.Router();
exports.userWalletRouter = router;
const authentication_1 = require("../middleware/authentication");
const rateLimiter_1 = require("../middleware/rateLimiter");
const user_wallet_controller_1 = require("../controller/user.wallet.controller");
router.route('/get-buy-sell-balance').post(rateLimiter_1.ApirateLimiter, [authentication_1.verifyUser], user_wallet_controller_1.getBuySellBalance);
router.route('/get-currency-balance').get(rateLimiter_1.ApirateLimiter, [authentication_1.verifyUser], user_wallet_controller_1.getCurrencyBalance);
router
    .route('/get-all-currencies-balance')
    .post(rateLimiter_1.ApirateLimiter, [authentication_1.verifyUser], user_wallet_controller_1.getAllCurrenciesBalance);
router
    .route('/get-deposit-withdraw-asset')
    .get(rateLimiter_1.ApirateLimiter, [authentication_1.verifyUser], user_wallet_controller_1.getDepositWithdrawList);
router.get('/get-all-networks', rateLimiter_1.ApirateLimiter, authentication_1.verifyUser, user_wallet_controller_1.getAllNetwork);
router.post('/get-user-walletAddress', rateLimiter_1.ApirateLimiter, authentication_1.verifyUser, user_wallet_controller_1.getUserWalletAddress);
router.route('/get-all-buy-sell-order').post(rateLimiter_1.ApirateLimiter, [authentication_1.verifyUser], user_wallet_controller_1.getAllBuySellOrder);
router.route('/get-symbol-funds').post(rateLimiter_1.ApirateLimiter, [authentication_1.verifyUser], user_wallet_controller_1.getSymbolFunds);
router.route('/get-all-currencies-symbol').get(rateLimiter_1.ApirateLimiter, user_wallet_controller_1.getAllCurrenciesSymbol);
//# sourceMappingURL=user.wallet.routes.js.map