import express from 'express';
const router = express.Router();
import { get_open_orders, coinTradingPairs, placeBuyOrder, placeSellOrder, placeSellStopLimit, placeBuyStopLimit, cancelOrder } from '../controller/controller';
import { verifyUser } from '../middleware/token_authentication';
import { validate_buy_asset_pro, validate_sell_asset_pro, validate_buy_stop_limit, validate_sell_stop_limit, validate_cancel_order } from '../middleware/req_validator';
import { OpenOrderCount } from '../middleware/OpenOrderCount';
import { tradingLimiter } from '../middleware/rateLimit';
// import { DevOpsGuru, DocDB } from 'aws-sdk';




router.post('/place-buy-order',
  // tradingLimiter,
  verifyUser,
  validate_buy_asset_pro,
  OpenOrderCount,
  placeBuyOrder
);

router.post('/place-sell-order',
  tradingLimiter,
  verifyUser,
  validate_sell_asset_pro,
  OpenOrderCount,
  placeSellOrder
);

router.post('/place-buy-stop-limit', tradingLimiter,verifyUser, validate_buy_stop_limit, OpenOrderCount, placeBuyStopLimit)

router.post('/place-sell-stop-limit',tradingLimiter, verifyUser, validate_sell_stop_limit, OpenOrderCount, placeSellStopLimit)

router.post('/cancel-order',tradingLimiter, verifyUser, validate_cancel_order, cancelOrder)

router.get('/get-open-orders', tradingLimiter,verifyUser, get_open_orders)

router.get('/get-coin-trading-pairs', tradingLimiter,verifyUser, coinTradingPairs)
export default router;