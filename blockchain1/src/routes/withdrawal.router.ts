import express from 'express';
const router = express.Router();
import { verifyUser } from '../middleware/authentication';
import { ApirateLimiter } from '../middleware/rateLimiter';
import {
 withdrawFunds,
 withdrawalHistory,
 generateWithdrawalPassword,
    withdrawLockoutTime
} from '../controller/withdrawal.controller';



router.post('/request-withdraw', ApirateLimiter,[verifyUser], withdrawFunds);
router.get('/withdrawal-history', ApirateLimiter,[verifyUser], withdrawalHistory);
router.route('/generate-withdrawal-password').post(ApirateLimiter,[verifyUser], generateWithdrawalPassword);
router.get('/withdrawal_lockout-time',ApirateLimiter,[verifyUser],withdrawLockoutTime);


export { router as withdrawalRouter };

