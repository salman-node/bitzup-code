import express from 'express';
const router = express.Router();
import {
    addFavorite,
    getFavorites,
    checkFavorite,
    getValidateCurrencies,
    getStakingCoins,
    getPriceData,
    marketDataUrl,
    stakeCoin,
    getUserStaking,
    cancelStaking
} from '../controller/currency.controller';
import { onboardingLimiter, priceTickerLimiter } from '../middleware/rateLimit';    
import { verifyUser } from '../middleware/authentication';

router.route('/add-favorite').post(onboardingLimiter,[verifyUser], addFavorite);   // modify
router.route('/favorites').get(onboardingLimiter,[verifyUser], getFavorites);
router.route('/check-favorite').post(onboardingLimiter,[verifyUser], checkFavorite);
router.get('/favorites-validate-currencies',onboardingLimiter, getValidateCurrencies);  // modify
router.get('/ticker',priceTickerLimiter,getPriceData)
router.get('/get-exchange-url',onboardingLimiter, marketDataUrl); 
router.get('/get-staking-coins',onboardingLimiter,getStakingCoins);
router.post('/stake-coin',onboardingLimiter,verifyUser, stakeCoin);
router.post('/cancel-staking',onboardingLimiter,verifyUser, cancelStaking); // modify
router.get('/get-user-staking',onboardingLimiter,verifyUser, getUserStaking); // modify'

export { router as currecyRouter };
