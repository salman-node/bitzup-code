import express from 'express';
const router = express.Router();
import {
  signUp,
  logIn,
  logOut,
  verifyAuth,
  verifyOtpAuth,
  get2FaAuth,
  generate2FaKey,
  delete2FaAuth,
  changePassword,
  forgotPass,
  getAllCountries,
  getuserProfile,
  getUserActivity,
  VerifyForgetPassword,
  setAntiPhisingCode,
  getReferralCodeURl,
  purchaseZeroFeeSubscription,
  getUserBonusDetails,
  getUserSubs,
  helpDeskTicket,
  getHypervergeCredentials,
  hypervergeWebhook,
  changeEmail
} from '../controller/user.controller';
import { verifyUser } from '../middleware/authentication';
import { sendEmailOtp, sendOTP } from '../controller/otp.controller';
import { onboardingLimiter,loginLimiter } from '../middleware/rateLimit';


router.post('/signup',onboardingLimiter, signUp);
router.post('/login',loginLimiter,logIn);  
router.get('/getUserProfile', onboardingLimiter,verifyUser , getuserProfile); 
router.get('/getReferralCodeURl', onboardingLimiter,verifyUser , getReferralCodeURl);
router.get('/getUserActivity',onboardingLimiter, verifyUser , getUserActivity);
router.post('/set-anti-phishing-code',onboardingLimiter, verifyUser , setAntiPhisingCode);
router.post('/logout',onboardingLimiter,verifyUser, logOut);
router.route('/verify-auth').post(onboardingLimiter,[verifyUser], verifyAuth);                    // add to doc
router.route('/verify-otp-auth').post(onboardingLimiter,[verifyUser], verifyOtpAuth);             // add to doc
router.route('/get-2fa').post(onboardingLimiter,[verifyUser], get2FaAuth);                        // add to doc
router.route('/delete-2fa').post([verifyUser], delete2FaAuth);                  // add to doc
router.route('/generate-2fa-key').post(onboardingLimiter,[verifyUser], generate2FaKey);           // add to doc
router.route('/change-password').post(onboardingLimiter,[verifyUser],changePassword); 
router.route('/change-email').post(onboardingLimiter,[verifyUser],changeEmail)            // add to doc
router.post('/forgot-password', onboardingLimiter,forgotPass);
router.post('/forget-password/verfiy',onboardingLimiter, VerifyForgetPassword);
router.get('/get-all-countries', onboardingLimiter,getAllCountries);
router.route('/send-otp').post(onboardingLimiter,sendOTP);
router.route('/send-email-otp').post(onboardingLimiter,[verifyUser],sendEmailOtp); 
router.route('/purchase-Zerofee-subscription').post(onboardingLimiter,verifyUser, purchaseZeroFeeSubscription); // add to doc
router.route('/get-user-bonus-details').get(onboardingLimiter,verifyUser,getUserBonusDetails);
router.route('/get-user-subscription').get(onboardingLimiter,verifyUser,getUserSubs);
router.route('/generate-helpdesk-ticket').post(onboardingLimiter,helpDeskTicket);
router.route('/get-hyperverge-credentials').get(onboardingLimiter,verifyUser, getHypervergeCredentials);
router.route('/kyc/hyperverge/callback').post(hypervergeWebhook); // add to doc

export { router as userRouter };
