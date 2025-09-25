"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllCurrenciesSymbol = exports.getTradeHistory = exports.getTrades = exports.getSymbolFunds = exports.getUserWalletAddress = exports.getAllNetwork = exports.getDepositWithdrawList = exports.getAllCurrenciesBalance = exports.getAvgPriceOrder = exports.getBuySellFees = exports.getAllBuySellOrder = exports.getCurrencyBalance = exports.getBuySellBalance = void 0;
exports.generateRandomOrderId = generateRandomOrderId;
exports.formatDate = formatDate;
const axios_1 = __importDefault(require("axios"));
const dotenv_1 = __importDefault(require("dotenv"));
// import winston from "winston";
const prisma_client_1 = require("../config/prisma.client");
// import { IWalletHistory } from '../types/models.types';
const db_query_1 = require("../model/db_query");
const defaults_1 = __importDefault(require("../config/defaults"));
const crypto_1 = __importDefault(require("crypto"));
const defaults_2 = __importDefault(require("../config/defaults"));
const utility_functions_1 = require("../utility/utility.functions");
// const prisma = new PrismaClient();
dotenv_1.default.config();
/*----- Get Buy Sell Balance -----*/
const getBuySellBalance = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    try {
        const { user_id: user_id } = req.body.user;
        const { pair_id } = req.body;
        console.log('pair_id', pair_id);
        if (!pair_id) {
            return res.status(400).json({
                status: "3",
                message: "Pair id required",
            });
        }
        if (!user_id) {
            return res.json({
                status: "0",
                message: "You are not authorized or user not present",
            });
        }
        console.log('validateIntegerStringOnly(pair_id.toString())', (0, utility_functions_1.validateIntegerStringOnly)(pair_id.toString()));
        const validatePairId = (0, utility_functions_1.validateIntegerStringOnly)(pair_id.toString());
        if (validatePairId) {
            return res.status(200).json({
                status: "0",
                message: "Invalid pair id.",
            });
        }
        console.log('before get_pair_data');
        const bal_data = yield (0, db_query_1.get_pair_data)(pair_id, user_id);
        console.log('bal_data', bal_data);
        // send fetched data to user
        return res.status(200).json({
            status: "1",
            data: {
                quote_balance: (_a = bal_data.quote_asset_balance) !== null && _a !== void 0 ? _a : 0,
                base_balance: (_b = bal_data.base_asset_balance) !== null && _b !== void 0 ? _b : 0,
                qty_decimal: bal_data.qty_decimal,
                price_decimal: bal_data.price_decimal,
                min_base: bal_data.min_base_qty,
                max_base: bal_data.max_base_qty,
                min_quote: bal_data.min_quote_qty,
                max_quote: bal_data.max_quote_qty
            },
        });
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ status: "0", message: err.message });
    }
});
exports.getBuySellBalance = getBuySellBalance;
// api to get currency balance 
const getCurrencyBalance = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { user_id: user_id } = req.body.user;
        const { currency_id } = req.query;
        if (!user_id) {
            return res.status(400).json({
                status: "3",
                message: "You are not authorized or user not present",
            });
        }
        if (!currency_id) {
            return res.status(400).json({
                status: "3",
                message: "currency_id required",
            });
        }
        const balanceData = yield prisma_client_1.shardPrisma.balances.findFirst({
            where: {
                user_id,
                currency_id: currency_id, // Ensure currency_id is a string
            },
            select: {
                current_balance: true
            },
        });
        if (!balanceData) {
            return res.status(200).json({
                status: "1",
                data: { balance: 0 },
            });
        }
        return res.status(200).json({
            status: "1",
            data: { balance: balanceData.current_balance },
        });
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ status: "0", message: err.message });
    }
});
exports.getCurrencyBalance = getCurrencyBalance;
function generateRandomOrderId() {
    const timestamp = new Date().getTime();
    const randomPart = Math.floor(Math.random() * 1000000);
    return `${timestamp}${randomPart}`;
}
// Function to convert Unix timestamp to yyyy-mm-dd hh-mm-ss format
function formatDate(timestamp) {
    const date = new Date(Number(timestamp)); // Convert to Date
    const istOffset = 5.5 * 60 * 60 * 1000; // IST offset in milliseconds (+5:30)
    const istDate = new Date(date.getTime() + istOffset); // Add offset
    const yyyy = istDate.getFullYear();
    const mm = String(istDate.getMonth() + 1).padStart(2, "0");
    const dd = String(istDate.getDate()).padStart(2, "0");
    const hh = String(istDate.getHours()).padStart(2, "0");
    const min = String(istDate.getMinutes()).padStart(2, "0");
    const ss = String(istDate.getSeconds()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd} ${hh}:${min}:${ss}`;
}
;
/*----- Get All Buy Sell Order -------*/
const getAllBuySellOrder = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { user_id: user_id } = req.body.user;
    const { pair_id } = req.query;
    console.log('pair_id12', pair_id);
    try {
        // remove symbol,order type
        if (!user_id) {
            return res.status(200).json({
                status: "0",
                message: "You are not authorized or user not present",
            });
        }
        let result;
        console.log('pair_id', 1);
        if (pair_id !== undefined && pair_id !== null && pair_id !== "") {
            const validatePairId = (0, utility_functions_1.validateIntegerStringOnly)(pair_id.toString());
            if (validatePairId) {
                console.log('pair_id is not valid', pair_id);
                return res.status(200).json({
                    status: "0",
                    message: "Invalid pair id.",
                });
            }
            console.log(2);
            result = yield prisma_client_1.globalPrisma.$queryRaw `
  SELECT 
    cur.symbol as fee_symbol,
    bs.id,
    cc.icon,
    bs.fee_currency,
    cc.pair_symbol,
    bs.type,
    bs.stop_limit_price,
    bs.order_price,
    bs.base_quantity,
    bs.quote_quantity,
    bs.executed_quote_quantity,
    bs.final_amount,
    bs.executed_base_quantity,
    bs.status,
    bs.order_type,
    bs.buy_sell_fees as fees,
    bs.created_at as date_time,
    bs.order_id 
  FROM buy_sell_pro_limit_open AS bs
  JOIN crypto_pair AS cc ON bs.pair_id = cc.id
  LEFT JOIN currencies AS cur ON bs.fee_currency = cur.currency_id
  WHERE bs.user_id = ${user_id} 
    AND bs.pair_id = ${Number(pair_id)} 
    AND bs.status IN ('FILLED', 'CANCELLED')
  ORDER BY bs.id DESC;
`;
            const resultWithIcon = result.map((item) => {
                return Object.assign(Object.assign({}, item), { icon: `${defaults_2.default.ICON_URL}${item.icon}`, date_time: formatDate(item.date_time) });
            });
            console.log('resultWithIcon', resultWithIcon);
            // send fetched data to user
            return res.status(200).json({
                status: "1",
                data: resultWithIcon,
            });
        }
        result = yield prisma_client_1.globalPrisma.$queryRaw `
    SELECT cur.symbol as fee_symbol,bs.id,cc.icon,bs.fee_currency,cc.pair_symbol,bs.type,bs.stop_limit_price,bs.order_price,bs.base_quantity,bs.quote_quantity,bs.executed_quote_quantity,bs.final_amount,bs.executed_base_quantity,bs.status,bs.order_type,bs.buy_sell_fees as fees,bs.created_at as date_time,bs.order_id 
    FROM buy_sell_pro_limit_open AS bs    
    JOIN crypto_pair AS cc ON bs.pair_id=cc.id
    LEFT JOIN 
    currencies AS cur ON bs.fee_currency = cur.currency_id
    WHERE bs.user_id=${user_id} and bs.status IN ("FILLED", "CANCELLED")  Order by bs.id DESC;`;
        console.log('result2', result);
        const resultWithIcon = result.map((item) => {
            return Object.assign(Object.assign({}, item), { icon: `${defaults_2.default.ICON_URL}${item.icon}`, date_time: formatDate(item.date_time) });
        });
        console.log('resultWithIcon', resultWithIcon);
        // send fetched data to user
        return res.status(200).json({
            status: "1",
            data: resultWithIcon,
        });
    }
    catch (error) {
        res.status(200).json({ status: "0", message: error.message });
    }
});
exports.getAllBuySellOrder = getAllBuySellOrder;
/*----- Get Buy Sell Fees -------*/
const getBuySellFees = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id: user_id } = req.body.user;
    try {
        if (!user_id) {
            return res.json({
                status: "0",
                message: "You are not authorized or user not present",
            });
        }
        const result = yield prisma_client_1.globalPrisma.$queryRaw `
    SELECT * from fees;`;
        // send fetched data to user
        res.status(200).json({
            status: "1",
            data: result,
        });
    }
    catch (error) {
        res.status(500).json({ status: "0", message: error.message });
    }
});
exports.getBuySellFees = getBuySellFees;
/*----- Get Average Price Order -------*/
const getAvgPriceOrder = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id: user_id } = req.body.user;
    const { order_id } = req.body;
    try {
        if (!user_id) {
            return res.json({
                status: "0",
                message: "You are not authorized or user not present",
            });
        }
        const avgPrice = yield prisma_client_1.shardPrisma.$queryRaw `
     SELECT AVG(usdt_price) AS average_usdt_price
     FROM buy_sell_pro_in_order
     WHERE order_id = ${order_id};
    `;
        // send fetched data to user
        res.status(200).json({
            status: "1",
            data: avgPrice,
        });
    }
    catch (error) {
        res.status(200).json({ status: "0", message: error.message });
    }
});
exports.getAvgPriceOrder = getAvgPriceOrder;
const getAllCurrenciesBalance = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { user_id: user_id } = req.body.user;
    try {
        const currenciesWithBalances = yield prisma_client_1.globalPrisma.$queryRaw `
      SELECT 
        c.currency_id,
        c.coin,
        c.symbol,
        c.icon,
        c.status,
        c.coin_decimal,
        c.qty_decimal,
        c.price_decimal,
        c.deposit,
        c.withdraw,
        c.withdrawl_fees,
        COALESCE(cp.current_price, CASE WHEN c.symbol = 'USDT' THEN 1 ELSE 0 END) AS usdtprice,
        COALESCE(cp.change_in_price, 0) AS change_in_price,
        COALESCE(b.current_balance, 0) AS main_balance,
        COALESCE(b.locked_balance, 0) AS unavailable_balance
      FROM 
        currencies c
      LEFT JOIN balances b 
        ON c.currency_id = b.currency_id AND b.user_id = ${user_id}
      LEFT JOIN crypto_pair cp 
        ON cp.pair_symbol = CONCAT(c.symbol, 'USDT')
      WHERE 
        c.symbol != 'INR'
    `;
        let usdtInvestedSum = 0;
        let coin_price;
        let btc_decimal = 0;
        let usdt_decimal = 0;
        const formattedData = currenciesWithBalances.map((currency) => {
            if (currency.symbol === "BTC") {
                coin_price = currency.usdtprice;
                btc_decimal = currency.qty_decimal;
            }
            if (currency.symbol === "USDT") {
                usdt_decimal = currency.qty_decimal;
            }
            const balance = currency.main_balance ? currency.main_balance : 0.0;
            const unavailable_balance = currency.unavailable_balance ? currency.unavailable_balance : 0.0;
            const usdtPrice = currency.usdtprice;
            const usdtInvested = balance * usdtPrice;
            usdtInvestedSum += usdtInvested;
            return {
                currency_id: currency.currency_id,
                coin: currency.coin,
                symbol: currency.symbol,
                icon: currency.icon,
                withdrawl_fees: currency.withdrawl_fees,
                usdtprice: currency.usdtprice,
                qty_decimal: currency.qty_decimal,
                price_decimal: currency.price_decimal,
                balance: balance,
                unavailable_balance: unavailable_balance,
                usdtInvested: currency.symbol === "USDT" ? balance : usdtInvested
            };
        });
        formattedData.sort((a, b) => b.usdtInvested - a.usdtInvested);
        const finalData = formattedData.map((item) => (Object.assign(Object.assign({}, item), { usdtInvested: Number(item.usdtInvested.toFixed(6)) })));
        //update usdtInvestedSum in db
        yield prisma_client_1.globalPrisma.users.update({
            where: {
                user_id: user_id,
            },
            data: {
                estimate_holdings_usd: usdtInvestedSum,
            },
        });
        return res.status(200).json({
            status: "1",
            iconPath: `${defaults_1.default.ICON_URL}`,
            iconPath1: `${defaults_1.default.ICON_URL1}`,
            totalBalance: (usdtInvestedSum).toFixed(2),
            btc_decimal: btc_decimal,
            usdt_decimal: usdt_decimal,
            totalCoinBalance: (usdtInvestedSum / coin_price).toFixed(8),
            data: finalData,
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).send({ status: "0", message: error.message });
    }
});
exports.getAllCurrenciesBalance = getAllCurrenciesBalance;
const getDepositWithdrawList = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { user_id: user_id } = req.body.user;
    const { type: type } = req.query;
    try {
        if (type !== 'deposit' && type !== 'withdraw') {
            return res.status(400).send({
                status: "3",
                message: "Invalid type parameter. Expected 'deposit' or 'withdraw'.",
            });
        }
        const currenciesWithBalances = type === "deposit"
            ? yield prisma_client_1.globalPrisma.$queryRaw `
        SELECT 
          c.currency_id,
          c.coin,
          c.symbol,
          c.icon,
          c.coin_decimal,
          c.qty_decimal,
          c.price_decimal,
          c.withdrawl_fees,
          c.usdtprice,
          COALESCE(b.current_balance, 0) AS main_balance
        FROM 
          currencies c
        LEFT JOIN balances b ON c.currency_id = b.currency_id AND b.user_id = ${user_id}
        WHERE 
          c.deposit = 'Active'
      `
            : yield prisma_client_1.globalPrisma.$queryRaw `
        SELECT 
          c.currency_id,
          c.coin,
          c.symbol,
          c.icon,
          c.coin_decimal,
          c.qty_decimal,
          c.price_decimal,
          c.withdrawl_fees,
          c.usdtprice,
          COALESCE(b.current_balance, 0) AS main_balance
        FROM 
          currencies c
        LEFT JOIN balances b ON c.currency_id = b.currency_id AND b.user_id = ${user_id}
        WHERE 
          c.withdraw = 'Active'
      `;
        res.status(200).json({
            status: "1",
            iconPath: `${defaults_1.default.ICON_URL}`,
            data: currenciesWithBalances,
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).send({ status: "0", message: error.message });
    }
});
exports.getDepositWithdrawList = getDepositWithdrawList;
const getAllNetwork = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { user_id: user_id } = req.body.user;
    const { currency_id: currency_id, type: type } = req.query;
    try {
        if (!currency_id) {
            return res.status(400).send({
                status: "0",
                message: "currency_id is required",
            });
        }
        if (type !== 'deposit' && type !== 'withdraw') {
            return res.status(400).send({
                status: "0",
                message: "Invalid type parameter. Expected 'deposit' or 'withdraw'.",
            });
        }
        if (!user_id) {
            return res.status(400).send({
                status: "0",
                message: "You are not authorized or user not present",
            });
        }
        console.log('currency_id', currency_id);
        const networkData = type === "deposit" ? yield prisma_client_1.globalPrisma.$queryRaw `SELECT 
               c.id,
               cn.network_id,
               cn.contract_address,
               ch.evm_compatible,
               ch.chain_name AS chain_name,
               ch.chain_id,
               ch.netw_fee AS network_fee,
               ch.min_dep AS min_deposit
               FROM 
                 currencies c
               JOIN 
                 currency_network cn ON c.currency_id = cn.currency_id
               JOIN 
                 chains ch ON cn.network_id = ch.chain_id 
               WHERE 
                c.currency_id = ${currency_id} and ch.deposit_status = 'Active'` :
            yield prisma_client_1.globalPrisma.$queryRaw `SELECT 
                c.id,
                cn.network_id,
                cn.contract_address,
                ch.evm_compatible,
                ch.chain_name AS chain_name,
                ch.chain_id,
                ch.netw_fee as network_fee,
                ch.min_with AS min_withdraw
                FROM 
                  currencies c
                JOIN 
                  currency_network cn ON c.currency_id = cn.currency_id
                JOIN 
                  chains ch ON cn.network_id = ch.chain_id
                WHERE 
                 c.currency_id = ${currency_id} and ch.withdrawal_status = 'Active'`;
        res.status(200).json({
            status: "1",
            data: networkData,
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).send({ status: "0", message: error.message });
    }
});
exports.getAllNetwork = getAllNetwork;
/**
 * Generate a unique XRP memo tag (unsigned 32-bit integer).
 */
function generateXrpMemoTag() {
    // Combine current timestamp and random bytes
    const input = `${Date.now()}-${crypto_1.default.randomBytes(8).toString('hex')}`;
    // Hash the input using SHA256
    const hash = crypto_1.default.createHash('sha256').update(input).digest();
    // Convert first 4 bytes of hash to unsigned 32-bit integer
    const memoTag = hash.readUInt32BE(0); // 0 to 4294967295
    return memoTag;
}
const getUserWalletAddress = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const { user_id } = req.body.user || {};
        const { evm_compatible, chain_id } = req.body;
        // Validation
        if (!user_id) {
            return res.status(401).json({ status: "0", message: "Unauthorized or user not present" });
        }
        if (chain_id === undefined || chain_id === null || chain_id === "") {
            return res.status(400).json({ status: "0", message: "chain_id is required" });
        }
        if (evm_compatible != "ONE" && evm_compatible != "ZERO") {
            return res.status(400).json({ status: "0", message: "evm_compatible must be 0 or 1" });
        }
        const keyValue = {};
        if (evm_compatible === "ONE") {
            keyValue.evm_compatible = evm_compatible;
        }
        else {
            keyValue.chain_id = Number(chain_id);
        }
        const existingWallet = yield prisma_client_1.shardPrisma.user_wallet.findFirst({
            where: Object.assign({ user_id: user_id }, keyValue),
            select: {
                address: true,
                memo: true
            },
        });
        console.log('existingwallet: ', existingWallet);
        if (existingWallet) {
            return res.status(200).json({ status: "1", data: existingWallet });
        }
        if (chain_id == "1600") {
            const getXRPAddress = yield prisma_client_1.globalPrisma.currency_network.findFirst({
                select: {
                    address: true
                },
                where: {
                    network_id: 1600
                }
            });
            const generatedMemo = generateXrpMemoTag();
            yield prisma_client_1.shardPrisma.user_wallet.create({
                data: {
                    user_id: user_id,
                    chain_id: Number(chain_id),
                    memo: generatedMemo.toString(),
                    address: getXRPAddress === null || getXRPAddress === void 0 ? void 0 : getXRPAddress.address,
                    evm_compatible: evm_compatible
                }
            });
            return res.status(defaults_1.default.HTTP_SUCCESS).send({
                status: "1",
                data: {
                    address: getXRPAddress === null || getXRPAddress === void 0 ? void 0 : getXRPAddress.address,
                    memo: generatedMemo
                }
            });
        }
        const getChainData = yield prisma_client_1.globalPrisma.chains.findFirst({
            where: {
                chain_id: chain_id
            },
            select: {
                deposit_chain_name: true,
            }
        });
        console.log("getChainData", getChainData);
        const url = defaults_1.default.Wallet_server_getAddress_url;
        const headers = {
            'Authorization': `Bearer ${defaults_1.default.wallet_server_token}`,
            'Content-Type': 'application/json'
        };
        const body = {
            chain_name: getChainData === null || getChainData === void 0 ? void 0 : getChainData.deposit_chain_name,
            evm_compatible: evm_compatible === "ONE" ? 1 : 0
        };
        console.log("url", url);
        console.log("headers", headers);
        console.log("body", body);
        const response = yield axios_1.default.post(url, body, { headers });
        console.log("reponse", response.data);
        if (((_a = response === null || response === void 0 ? void 0 : response.data) === null || _a === void 0 ? void 0 : _a.success) == "1") {
            const newWallet = yield prisma_client_1.shardPrisma.user_wallet.create({
                data: {
                    user_id: user_id,
                    chain_id: Number(chain_id),
                    memo: "",
                    address: response.data.data.address,
                    evm_compatible: evm_compatible
                },
            });
            if (newWallet) {
                return res.status(200).json({ status: "1", data: { address: response.data.data.address, memo: "" } });
            }
            return res.status(500).json({ status: "0", message: "Failed to create wallet address" });
        }
        else {
            return res.status(500).json({ status: "0", message: "Failed to get address from wallet server" });
        }
    }
    catch (error) {
        console.error("getUserWalletAddress error:", error);
        return res.status(500).json({ status: "0", message: "Internal Server Error", error: error.message });
    }
});
exports.getUserWalletAddress = getUserWalletAddress;
const getSymbolFunds = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c, _d;
    const { user_id: user_id } = req.body.user;
    const { currency_id } = req.body;
    try {
        if (!user_id) {
            return res.status(400).send({
                status: "3",
                message: "You are not authorized or user not present",
            });
        }
        if (!currency_id) {
            return res.status(400).send({
                status: "3",
                message: "provide currency_id",
            });
        }
        //query to get user main_balance and locked_balance from balances tables using user_id and  currency_id
        const currencyData = yield prisma_client_1.shardPrisma.balances.findMany({
            select: {
                main_balance: true,
                locked_balance: true,
                current_balance: true,
            },
            where: {
                user_id: user_id,
                currency_id: currency_id,
            },
        });
        const data = {
            available: (_b = (_a = currencyData[0]) === null || _a === void 0 ? void 0 : _a.current_balance) !== null && _b !== void 0 ? _b : 0.0,
            unavailable: (_d = (_c = currencyData[0]) === null || _c === void 0 ? void 0 : _c.locked_balance) !== null && _d !== void 0 ? _d : 0.0,
        };
        return res.status(200).json({
            status: "1",
            data: [data],
        });
    }
    catch (error) {
        console.error("Error fetching data:", error.message);
        res.status(500).send({
            status: "0",
            message: "Unable to fetch data from Binance API",
        });
    }
});
exports.getSymbolFunds = getSymbolFunds;
// Get Trades Data
const getTrades = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id: user_id } = req.body.user;
    const { symbol } = req.body;
    try {
        if (!user_id) {
            return res.status(400).json({
                status: "3",
                message: "You are not authorized or user not present",
            });
        }
        const arrayCoinId = yield prisma_client_1.globalPrisma.$queryRaw `SELECT id from currencies where symbol=${symbol.toUpperCase()}`;
        const coin_id = arrayCoinId[0].currency_id;
        // use buy sell order
        const tradeData = yield prisma_client_1.shardPrisma.$queryRaw `
    SELECT date_time,quantity,usdt_price FROM buy_sell_pro_in_order 
    WHERE user_id=${user_id} AND coin_id = ${coin_id} AND status="FILLED";
    `;
        const formattedData = tradeData
            .map((trade) => {
            return {
                time: formatDate(parseInt(trade.date_time, 10)),
                quantity: parseFloat(trade.quantity).toFixed(2),
                price: trade.usdt_price,
                timestamp: trade.date_time,
            };
        })
            .sort((a, b) => parseFloat(b.timestamp) - parseFloat(a.timestamp));
        res.status(200).json({
            status: "1",
            data: formattedData.slice(0, 10),
        });
    }
    catch (error) {
        res.status(500).json({ status: "0", message: error.message });
    }
});
exports.getTrades = getTrades;
// Get Trade History data
const getTradeHistory = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id: user_id } = req.body.user;
    //const { type } = req.body;
    try {
        if (!user_id) {
            return res.status(400).json({
                status: "3",
                message: "You are not authorized or user not present",
            });
        }
        const tradeHistData = yield prisma_client_1.globalPrisma.$queryRaw `
    SELECT currencies.symbol AS symbol,
       buy_sell_pro_in_order.quantity AS quantity,
       buy_sell_pro_in_order.fees AS fees,
       buy_sell_pro_in_order.type AS type,
       buy_sell_pro_in_order.date_time AS date_time,
       buy_sell_pro_in_order.usdt_price AS usdt_price
    FROM buy_sell_pro_in_order
    JOIN currencies ON buy_sell_pro_in_order.coin_id = currencies.id
    WHERE buy_sell_pro_in_order.user_id = ${user_id};
    `;
        const formattedData = tradeHistData
            .map((trade) => {
            return {
                date: formatDate(parseInt(trade.date_time, 10)),
                pair: `${trade.symbol}/${trade.coin_base}`,
                symbol: trade.symbol,
                type: trade.type,
                price: trade.usdt_price,
                executed: trade.quantity, // how much filled
                fees: trade.fees,
                role: "--",
                sor: "--",
                realized_pnl: "--",
                total: trade.quantity,
                totalInUsdt: parseFloat(trade.quantity) * parseFloat(trade.usdt_price),
                timestamp: trade.date_time,
            };
        })
            .sort((a, b) => parseFloat(b.timestamp) - parseFloat(a.timestamp));
        res.status(200).json({
            status: "1",
            data: formattedData,
        });
    }
    catch (error) {
        res.status(500).json({ status: "0", message: error.message });
    }
});
exports.getTradeHistory = getTradeHistory;
const getAllCurrenciesSymbol = (_req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const currencies = yield prisma_client_1.globalPrisma.currencies.findMany({
            select: {
                symbol: true,
                currency_id: true,
                icon: true,
                coin: true,
            },
        });
        if (!currencies || currencies.length === 0) {
            return res.status(404).json({ status: "0", message: "No currencies found" });
        }
        //map with icon URL
        const formattedCurrencies = currencies.map((currency) => (Object.assign(Object.assign({}, currency), { icon: `${defaults_1.default.ICON_URL}${currency.icon}` })));
        return res.status(200).json({
            status: "1",
            data: formattedCurrencies,
        });
    }
    catch (error) {
        console.error("Error fetching currencies:", error.message);
        res.status(500).json({ status: "0", message: "Internal Server Error" });
    }
});
exports.getAllCurrenciesSymbol = getAllCurrenciesSymbol;
//# sourceMappingURL=user.wallet.controller.js.map