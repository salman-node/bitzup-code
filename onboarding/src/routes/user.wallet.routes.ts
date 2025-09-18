import express from 'express';
const router = express.Router();
import { verifyUser } from '../middleware/authentication';
const { onboardingLimiter } = require('../middleware/rateLimit');
import {
  getSymbolFunds
} from '../controller/user.wallet.controller';

// Object to store the last timestamp of each user's API call
const userLastCall: { [key: string]: number } = {};


router.route('/get-symbol-funds').post(onboardingLimiter,[verifyUser], getSymbolFunds);


export function throttleMiddleware(
  req: express.Request,
  res: express.Response,
  next: express.NextFunction,
) {
  // Extract the user ID from the request
  const userId = req.body.user.id;

  // Check if the user's last API call timestamp is available
  const lastCallTime = userLastCall[userId];

  // If the user has made a recent API call, throttle the request
  if (lastCallTime && Date.now() - lastCallTime < 1000) {
    console.log('too many requests');
    return res.status(429).json({ status: '0', message: 'Too Many Requests' });
  }

  // Update the user's last API call timestamp
  userLastCall[userId] = Date.now();

  // Call the next middleware or route handler
  next();
}

export { router as userWalletRouter };
