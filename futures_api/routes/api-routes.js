import express from "express";
import { depositToSubAcc, getBalance, withdrawFromSubAcc } from "../controller/wallet-controller.js";
import { createSubAccount, getAllSubAccount, getMarginMode } from "../controller/account-controller.js";
import { addFavorite, checkFavorite, estimateLiquidationPrice, getAllCurrData, getCurrData, getFavCurrencies, getFeeRate, getFuturesCurrencies, getOrderBook, getTickers, getTrades, marketSettings } from "../controller/market-controller.js";
import { verifyUser } from "../middleware/middleware.js";
import { addIsolatedMargin, autoIsolatedMargin, cancelAllOrders, cancelOrder, closePosition, getClosedPnL, getLeverage, getOpenOrders, getOrderHistory, getPosition, getTradeHistory, modifyOrder, placeOrder, setLeverage, setTradingStop, switchMarginMode } from "../controller/trade-controller.js";
import { validateDepositToSubAcc, validateGetBalance } from "../utils/wallet-validation.js";
import { validateAddIsolatedMargin, validateAutoIsolatedMargin, validateCancelAllOrders, validateCancelOrder, validateClosePosition, validateGetLeverage, validateGetOpenOrders, validateGetOrderHistory, validateGetPosition, validateGetTradeHistoryAndClosedPnL, validateModifyOrder, validatePlaceOrder, validateSetLeverage, validateSetTradingStop, validateSwitchMarginMode } from "../utils/trade-validation.js";
import { addIsolatedMarginLimiter10, assetTransferLimiter5, autoIsolatedMarginLimiter10, cancelAllOrderLimiter5, cancelOrderLimiter5, closedPnlLimiter40, currencyDataLimiter10, feeRateLimiter10, getMarginModeLimiter40, getPositionLimiter40, modifyOrderLimiter5, openOrdersLimiter40, orderHistoryLimiter40, placeOrderLimiter5, setLeverageLimiter10, setTradingStopLimiter10, subAccountLimiter1, subAccountLimiter10, switchMarginModeLimiter10, tradeHistoryLimiter40, walletBalanceLimiter40 } from "../middleware/rateLimiter.js";
import { validateAddFavorite, validateEstLiquidatePrice } from "../utils/market-validation.js";

const route = express.Router();

// api Routes
route.get("/test", (_req, res) => {
    res.status(200).json({ status: "1", message: "API is working." });
});

// Account Api Routes
route.get("/create-sub-account",verifyUser,subAccountLimiter1,createSubAccount);
route.get("/get-all-sub-acc",verifyUser,subAccountLimiter10,getAllSubAccount)
route.post("/deposit-to-sub-acc",verifyUser,assetTransferLimiter5,validateDepositToSubAcc,depositToSubAcc)
route.post("/withdraw-from-sub-acc",verifyUser,assetTransferLimiter5,validateDepositToSubAcc,withdrawFromSubAcc)
route.get("/get-margin-mode",verifyUser,getMarginModeLimiter40,getMarginMode)

// Trade Api Routes
route.post("/set-leverage",verifyUser,setLeverageLimiter10,validateSetLeverage,setLeverage);
route.post("/get-leverage",verifyUser,getPositionLimiter40,validateGetLeverage,getLeverage);
route.post("/switch-margin-mode",verifyUser,switchMarginModeLimiter10,validateSwitchMarginMode,switchMarginMode);
route.post("/add-isolated-margin",verifyUser,addIsolatedMarginLimiter10,validateAddIsolatedMargin,addIsolatedMargin);
route.post("/auto-isolated-margin",verifyUser,autoIsolatedMarginLimiter10,validateAutoIsolatedMargin,autoIsolatedMargin);
route.post("/set-trading-stop",verifyUser,setTradingStopLimiter10,validateSetTradingStop,setTradingStop);

route.post("/get-positions",verifyUser,getPositionLimiter40,validateGetPosition,getPosition);  // max = 50/sec
route.post("/place-order",verifyUser,placeOrderLimiter5,validatePlaceOrder,placeOrder) // max = 10/sec
route.post("/cancel-order",verifyUser,cancelOrderLimiter5,validateCancelOrder,cancelOrder) // max = 10/sec
route.post("/cancel-all-order",verifyUser,cancelAllOrderLimiter5,validateCancelAllOrders,cancelAllOrders) // max = 10/sec
route.post("/modify-order",verifyUser,modifyOrderLimiter5,validateModifyOrder,modifyOrder) // max = 10/sec
route.post("/close-position",verifyUser,placeOrderLimiter5,validateClosePosition,closePosition) // max = 10/sec
route.post("/get-open-orders",verifyUser,openOrdersLimiter40,validateGetOpenOrders,getOpenOrders) // max = 50/sec
route.post("/get-order-history",verifyUser,orderHistoryLimiter40,validateGetOrderHistory,getOrderHistory) //  max = 50/sec
route.post("/get-trade-history",verifyUser,tradeHistoryLimiter40,validateGetTradeHistoryAndClosedPnL,getTradeHistory) // max = 50/sec
route.post("/get-closed-pnl",verifyUser,closedPnlLimiter40,validateGetTradeHistoryAndClosedPnL,getClosedPnL) // max = 50/sec

// Wallet Api Routes
route.post("/get-balance",verifyUser,walletBalanceLimiter40,validateGetBalance,getBalance); // max = 50/sec

// Market Api Routes
route.get("/check-favorite",verifyUser,checkFavorite);
route.post("/add-favorite",verifyUser,validateAddFavorite,addFavorite);
route.get("/get-curr-data",getCurrData);
route.get("/get-all-curr-data",getAllCurrData);
route.get("/get-futures-currencies",getFuturesCurrencies);
route.get("/get-fav-currencies",verifyUser,getFavCurrencies);
route.get("/market-settings",marketSettings);
route.get("/get-fee-rate",feeRateLimiter10,getFeeRate);
route.post("/estimate-liquidation-price",validateEstLiquidatePrice,estimateLiquidationPrice);
route.get("/get-order-book",getOrderBook);
route.get("/get-ticker",getTickers);
route.get("/get-trades",getTrades);

export default route;