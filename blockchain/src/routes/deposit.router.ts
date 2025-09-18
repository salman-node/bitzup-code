import express from 'express';
const router = express.Router();
import { verifyUser } from '../middleware/authentication';
import { ApirateLimiter } from '../middleware/rateLimiter';
import {
 depositHistory, depositWebhook

} from '../controller/deposit.controller';


router.get('/deposit-history',ApirateLimiter, [verifyUser], depositHistory);

router.post('/deposit-webhook',ApirateLimiter,depositWebhook);

export { router as depositRouter };

