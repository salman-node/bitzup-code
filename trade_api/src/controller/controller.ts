require("dotenv").config();
//binance 
// bitget
// bybit
// import { Request, Response } from "express";
import Big from "big.js";
import { prisma } from "../config/prisma_client";
import { config, AdminBinanceAccounts, AdminBitgetAccounts } from "../config/config";
import { getOrderType, getSide } from "../utility/constants";
import { GenerateUniqueID } from "../utility/generator";
// import { getIplocation } from "../utility/utility.functions";

import {
  Spot,
  TimeInForce,
  NewOrderRespType,
} from "@binance/connector-typescript";
import { randomUUID } from "crypto";

import axios from "axios";
import crypto from "crypto";


// Helper to generate signed headers
function generateHeaders(method: string, requestPath: string, API_KEY: string, API_PASSPHRASE: string, API_SECRET: string, body: string) {
  const timestamp = Date.now().toString();
  const prehash = timestamp + method.toUpperCase() + requestPath + body;

  const signature = crypto
    .createHmac("sha256", API_SECRET)
    .update(prehash)
    .digest("base64");

  return {
    "ACCESS-KEY": API_KEY,
    "ACCESS-SIGN": signature,
    "ACCESS-TIMESTAMP": timestamp,
    "ACCESS-PASSPHRASE": API_PASSPHRASE,
    "Content-Type": "application/json",
    "locale": "en-US",
    // "paptrading": "1",
  };
}

const getAccountConfig = (accountName: string) => {
  let apiKey, apiSecret, binance_url;

  for (const account of AdminBinanceAccounts) {
    if (account.name === accountName) {
      apiKey = account.apiKey;
      apiSecret = account.apiSecret;
      binance_url = account.binance_url;
      break;
    }
  }
  // Return a new instance of Spot with the selected credentials
  return new Spot(apiKey, apiSecret, {
    baseURL: binance_url, // Make sure this is configured in .env
    timeout: 1000,
  });
};

const getBitgetConfig = (accountName: string) => {
  let apiKey, apiSecret, apiPassPhrase, baseUrl, orderPath, cancelOrderPath, orderInfoPath, balancePath;

  for (const account of AdminBitgetAccounts) {
    if (account.name === accountName) {
      apiKey = account.apiKey;
      apiSecret = account.apiSecret;
      baseUrl = account.baseUrl;
      orderPath = account.orderPath;
      apiPassPhrase = account.apiPassPhrase;
      cancelOrderPath = account.cancelOrderPath;
      orderInfoPath = account.orderInfoPath;
      balancePath = account.balancePath
      break;
    }
  }
  // Return the configuration object for Bitget
  return {
    apiKey,
    apiSecret,
    baseUrl,
    apiPassPhrase: apiPassPhrase,
    orderPath: orderPath,
    cancelOrderPath: cancelOrderPath,
    orderInfoPath: orderInfoPath,
    balancePath: balancePath
  };
}

export const placeBuyOrder = async (req: any, res: any) => {
  console.log('in controller..')
  try {
    const reqBody = req.body;
    const {
      pair_id,
      quote_volume,
      base_volume,
      limit_price,
      order_type,
      stop_limit_price,
      device_type,
      device_info,
      TradeAccount,
      api_id
    } = reqBody;

    const { user_id } = req.body.user;

    if (order_type.toUpperCase() == "LIMIT") {
      if (!base_volume) {
        return res.status(config.HTTP_BAD_REQUEST).send({
          status_code: config.HTTP_BAD_REQUEST,
          status: "3",
          message: "Base volume is required for LIMIT order type",
        });
      }
    }

    if (!api_id || !["binance", "bitget"].includes(api_id)) {
      console.error("Invalid or missing api_id:", api_id);
      return res.status(config.HTTP_BAD_REQUEST).send({
        status_code: config.HTTP_BAD_REQUEST,
        status: "3",
        message: "Invalid or missing api_id. Supported values are 'binance' or 'bitget'.",
      });
    }
    console.log("API ID:", api_id);
    const orderType = order_type.toUpperCase();
    const ip_address = req.headers['x-real-ip'] || req.headers['x-forwarded-for'];

    const getPairData = await prisma.crypto_pair.findMany({
      where: { id: parseInt(pair_id) },
      select: {
        base_asset_id: true,
        quote_asset_id: true,
        id: true,
        pair_symbol: true,
        current_price: true,
        min_quote_qty: true,
        min_base_qty: true,
        max_base_qty: true,
        max_quote_qty: true,
        trade_fee: true,
        quantity_decimal: true,
        price_decimal: true,
        status: true,
      },
    });

    console.log("Pair Data:", getPairData);
    if (!getPairData.length) {
      return res.status(config.HTTP_BAD_REQUEST).send({
        status_code: config.HTTP_BAD_REQUEST,
        status: "3",
        message: "Invalid pair id",
      });
    }

    const side = "BUY";
    const pairData = getPairData[0];
    // const pairDecimal = pairData.quantity_decimal;
    const pairSymbol = pairData.pair_symbol;
    const quote_asset_id = pairData.quote_asset_id;
    const limitPrice = new Big(limit_price);

    const quoteVol = orderType === "MARKET" ? new Big(quote_volume) : new Big(base_volume).times(limitPrice);
    const minQuote = new Big(pairData.min_quote_qty);
    const maxQuote = new Big(pairData.max_quote_qty);

    if (quoteVol.lte(minQuote) || quoteVol.gt(maxQuote)) {
      return res.status(config.HTTP_SUCCESS).send({
        status_code: config.HTTP_SUCCESS,
        status: 0,
        message: `Amount must be greater than ${minQuote.toString()} and less than or equal to ${maxQuote.toString()}`,
      });
    }


    if (api_id === "bitget") {
      console.log('Validating Bitget stop limit sell prices...');
      const symbolInfo = await getBitgetSymbolInfo(pairSymbol);
      if (!symbolInfo) throw new Error(`Symbol info not found for ${pairSymbol}`);

      // 2. Fetch current market price
      const CurrentmarketPrice = await getBitgetMarketPrice(pairSymbol);
      const marketPrice = Big(CurrentmarketPrice);

      //3. Compute allowed price boundaries
      const buyLimitRatio = Big(symbolInfo.buyLimitPriceRatio || "0");

      const maxBuyPrice = marketPrice.times(Big(1).plus(buyLimitRatio));
      // console.log('max: ', { marketPrice, buyLimitRatio, sellLimitRatio, maxBuyPrice, minSellPrice.toString() }/)
      // 4. Validate
      if (side.toLowerCase() === "buy" && limitPrice.gt(maxBuyPrice)) {
        return res.status(config.HTTP_SUCCESS).send({
          status_code: config.HTTP_SUCCESS,
          status: 0,
          message: `${pairSymbol} buy price should be Less than ${maxBuyPrice.toString()}`,
        });
      }
    }
    const OrderId = GenerateUniqueID(10, randomUUID(), `${user_id}-`);

    let userBalance;
    try {
      userBalance = await prisma.$transaction(async (tx) => {
        const [userBalanceRecord]: any = await tx.$queryRawUnsafe(
          `SELECT current_balance FROM balances WHERE user_id = ? AND currency_id = ? FOR UPDATE`,
          user_id,
          quote_asset_id
        );

        if (!userBalanceRecord) {
          throw new Error("User balance not found");
        }

        const currentBalance = new Big(userBalanceRecord.current_balance);

        if (currentBalance.lt(quoteVol)) {
          throw new Error("Insufficient balance");
        }
        // Balance deduction
        await tx.balances.update({
          where: {
            user_id_currency_id: {
              user_id,
              currency_id: quote_asset_id
            }
          },
          data: {
            current_balance: {
              decrement: quoteVol.toString()
            },
            locked_balance: {
              increment: quoteVol.toString()
            }
          }
        });

        return currentBalance
      });
    } catch (error: any) {
      console.error("Error fetching user balance:", error);
      return res.status(config.HTTP_SUCCESS).send({
        status_code: config.HTTP_SUCCESS,
        status: 0,
        message: error.Error || "User balance not found",
      });
    }

    await prisma.buy_sell_pro_limit_open.create({
      data: {
        user_id: user_id,
        pair_id: parseInt(pair_id),
        type: side,
        base_quantity: orderType === "LIMIT" ? new Big(base_volume).toString() : "0",
        quote_quantity: quoteVol.toString(),
        order_price: limit_price || "0",
        executed_base_quantity: "0",
        executed_quote_quantity: "0",
        stop_limit_price: stop_limit_price || "0",
        oco_stop_limit_price: null,
        order_id: OrderId,
        order_type: orderType,
        device: null,
        account_id: TradeAccount,
        api_id: api_id
      },
    });

    await prisma.users_transactions.create({
      data: {
        user_id: user_id,
        coin_id: pairData.quote_asset_id,
        amount: quoteVol.toString(),
        opening: userBalance.toString(),
        closing: userBalance.minus(quoteVol).toString(),
        order_id: OrderId,
        type: "Dr",
        remarks: "Buy",
        description: JSON.stringify({ type: "buy order Placed", pair_id: pairData.id, pair_symbol: pairSymbol, order_type: orderType, base_volume: base_volume, limit_price: limit_price }),
      },
    });

    let options: any;
    if (orderType === "LIMIT") {
      options = {
        price: limit_price,
        quantity: new Big(base_volume).toString(),
        timeInForce: TimeInForce.GTC,
        newClientOrderId: OrderId,
        newOrderRespType: NewOrderRespType.FULL,
        recvWindow: 5000
      };
    } else if (orderType === "MARKET") {
      options = {
        quoteOrderQty: quoteVol.toString(),
        newClientOrderId: OrderId,
        recvWindow: 5000
      };
    }

    let orderData;
    // let orderSuccess = false;   // new line 
    try {
      if (api_id === "binance") {
        const client = getAccountConfig(TradeAccount);
        orderData = await client.newOrder(
          pairSymbol,
          getSide(side),
          getOrderType(orderType),
          options
        );
        console.log("Binance Order Data:", orderData);
        // orderSuccess = true;  // new line
      } else if (api_id === "bitget") {
        // Place Bitget Order
        const bitgetBody = {
          symbol: pairSymbol,
          side: side.toLowerCase(), // "buy" or "sell"
          orderType: orderType.toLowerCase(), // "limit" or "market"
          force: "gtc",
          price: limit_price || "0",
          size: order_type.toLowerCase() == "market" ? quoteVol.toString() : new Big(base_volume).toString(),
          clientOid: OrderId,
        };

        const method = "POST";
        const bitgetConfig: any = getBitgetConfig(TradeAccount);
        const bitgetHeaders = generateHeaders(method, bitgetConfig.orderPath, bitgetConfig.apiKey, bitgetConfig.apiPassPhrase, bitgetConfig.apiSecret, JSON.stringify(bitgetBody));

        const bitgetRes = await axios.post(bitgetConfig.baseUrl + bitgetConfig.orderPath, bitgetBody, { headers: bitgetHeaders });

        if (bitgetRes.data?.code === "00000") {
          orderData = {
            orderId: bitgetRes.data.data.orderId,
            clientOrderId: bitgetRes.data.data.clientOid,
            status: "NEW",
            origQty: bitgetBody.size,
            executedQty: "0",
            cummulativeQuoteQty: "0",
            price: bitgetBody.price,
            side: side.toUpperCase(),
            type: orderType.toUpperCase(),
            transactTime: Date.now()
          };
          // orderSuccess = true;
        } else {
          throw new Error(JSON.stringify(bitgetRes.data));
        }

      } else {
        throw new Error("Invalid api_id provided.");
      }


    } catch (Error: any) {
      console.error(`${api_id} Order Placement Error: `, Error);

      // roolback user balance
      await prisma.balances.update({
        where: {
          user_id_currency_id: {
            user_id: user_id,
            currency_id: pairData.quote_asset_id,
          },
        },
        data: {
          current_balance: {
            increment: quoteVol.toString(),
          },
          locked_balance: {
            decrement: quoteVol.toString(),
          }
        },
      });
      await prisma.users_transactions.create({
        data: {
          user_id: user_id,
          coin_id: pairData.quote_asset_id,
          amount: quoteVol.toString(),
          opening: userBalance.minus(quoteVol).toString(),
          closing: userBalance.toString(),
          order_id: OrderId,
          type: "Cr",
          remarks: "Buy",
          description: JSON.stringify({ type: "buy order revert", pair_id: pairData.id, pair_symbol: pairSymbol, order_type: orderType, base_volume: base_volume, limit_price: limit_price }),
        },
      });
      await prisma.buy_sell_pro_limit_open.update({
        data: {
          status: "FAILED",
          response: JSON.stringify(Error),
        },
        where: {
          order_id: OrderId,
        },
      });

      return res.status(config.HTTP_SUCCESS).send({
        status_code: config.HTTP_SUCCESS,
        status: 0,
        message: "Order failed to place.",
      });
    }

    console.log(orderData);
    const status = orderData.status;
    const OrderResponse = orderData;

    // await prisma.$transaction([
    await prisma.buy_sell_pro_limit_open.update({
      data: {
        api_order_id: orderData.orderId.toString(),
        status: status
      },
      where: {
        order_id: orderData.clientOrderId,
      },
    }),
      await prisma.buy_sell_order_response.create({
        data: {
          order_id: orderData.clientOrderId,
          api_order_id: orderData.orderId.toString(),
          response: JSON.stringify(OrderResponse),
        },
      });
    // ]);

    const responseData = {
      order_id: orderData.clientOrderId,
      base_quantity: orderData.origQty,
      quote_quantity: orderData.cummulativeQuoteQty,
      order_price: orderData.price,
      type: orderData.side,
      order_type: orderData.type,
      executed_base_quantity: orderData.executedQty,
      executed_quote_quantity: orderData.cummulativeQuoteQty,
      status: orderData.status,
      created_at: orderData.transactTime,
    };

    // const location = await getIplocation(ip_address);
    await prisma.activity_logs.create({
      data: {
        user_id: user_id,
        activity_type: "Placed buy order",
        ip_address: ip_address,
        device_type: device_type,
        device_info: device_info,
        location: ""
      },
    });

    return res.status(config.HTTP_SUCCESS).send({
      status_code: config.HTTP_SUCCESS,
      status: "1",
      message: "Order Placed Successfully",
      Data: [responseData],
    });

  } catch (e) {
    console.log(e);
    return res.status(500).send({ status_code: 500, status: false, msg: e, Data: [] });
  }
};

export const placeSellOrder = async (req: any, res: any) => {
  try {
    const {
      pair_id,
      base_volume,
      limit_price,
      order_type,
      stop_limit_price,
      device_type,
      device_info,
      TradeAccount,
      api_id
    } = req.body;

    const { user_id } = req.body.user;

    const ip_address = req.headers['x-real-ip'];
    const orderType = order_type.toUpperCase();


    if (!api_id || !["binance", "bitget"].includes(api_id)) {
      console.error("Invalid or missing api_id:", api_id);
      return res.status(config.HTTP_BAD_REQUEST).send({
        status_code: config.HTTP_BAD_REQUEST,
        status: "3",
        message: "Invalid or missing api_id. Supported values are 'binance' or 'bitget'.",
      });
    }

    const pairData = await prisma.crypto_pair.findFirst({
      where: { id: parseInt(pair_id) },
      select: {
        base_asset_id: true,
        quote_asset_id: true,
        id: true,
        pair_symbol: true,
        current_price: true,
        min_quote_qty: true,
        min_base_qty: true,
        max_base_qty: true,
        max_quote_qty: true,
        trade_fee: true,
        quantity_decimal: true,
        price_decimal: true,
        status: true,
      },
    });

    if (!pairData) {
      return res.status(config.HTTP_BAD_REQUEST).send({
        status_code: config.HTTP_BAD_REQUEST,
        status: "3",
        message: "Invalid pair id",
      });
    }

    const {
      base_asset_id,
      pair_symbol,
      quantity_decimal,
      price_decimal
    } = pairData;

    const baseVolume = new Big(base_volume);

    // Quote volume calculation
    let quoteVol: Big = orderType === "MARKET"
      ? baseVolume.times(pairData.current_price)
      : baseVolume.times(limit_price);

    const minQuote = new Big(pairData.min_quote_qty);
    const maxQuote = new Big(pairData.max_quote_qty);

    if (quoteVol.lt(minQuote) || quoteVol.gt(maxQuote)) {
      return res.status(config.HTTP_SUCCESS).send({
        status_code: config.HTTP_SUCCESS,
        status: 0,
        message: `Amount must be greater than ${minQuote.toString()} and less than or equal to ${maxQuote.toString()}`,
      });
    }

    let marketPrice: Big = Big(0);
    const limitPrice = Big(limit_price);

    if (api_id === "bitget" && orderType === "LIMIT") {
      console.log('Validating Bitget stop limit sell prices...');
      const symbolInfo = await getBitgetSymbolInfo(pair_symbol);
      if (!symbolInfo) throw new Error(`Symbol info not found for ${pair_symbol}`);

      // 2. Fetch current market price
      const CurrentmarketPrice = await getBitgetMarketPrice(pair_symbol);
      marketPrice = Big(CurrentmarketPrice);

      //3. Compute allowed price boundaries
      const buyLimitRatio = Big(symbolInfo.buyLimitPriceRatio || "0");
      const sellLimitRatio = Big(symbolInfo.sellLimitPriceRatio || "0");

      console.log('ratios: ', { buyLimitRatio, sellLimitRatio }, marketPrice.toString())

      const minSellPrice = marketPrice.times(Big(1).minus(sellLimitRatio));


      if (limitPrice.lt(minSellPrice)) {
        console.log('limit price error: ', limitPrice.toString(), minSellPrice.toString());
        // throw new Error(`${pair_symbol} sell price cannot be lower than ${minSellPrice.toFixed(symbolInfo.pricePrecision)}`);
        return res.status(config.HTTP_SUCCESS).send({
          status_code: config.HTTP_SUCCESS,
          status: 0,
          message: `${pair_symbol} sell price should be Greater than ${minSellPrice.toString()}`,
        });
      }
    }

    // Calculate quote quantity only if LIMIT
    let quoteQuantity = new Big(0);
    if (orderType === "LIMIT") {
      quoteQuantity = baseVolume.times(limitPrice);
    }

    const OrderId = GenerateUniqueID(10, randomUUID(), `${user_id}-`);
    let userBalance: Big;



    try {

      userBalance = await prisma.$transaction(async (tx) => {
        // 🔒 Lock the balance row explicitly
        const [userAssetBalance]: any = await tx.$queryRawUnsafe(
          `SELECT current_balance FROM balances WHERE user_id = ? AND currency_id = ? FOR UPDATE`,
          user_id,
          base_asset_id
        );

        if (!userAssetBalance) {
          throw new Error("User balance not found");
        }

        const currentBalance = new Big(userAssetBalance.current_balance.toString());


        if (currentBalance.lt(baseVolume)) {
          throw new Error("Sorry, your base balance is insufficient.");
        }


        // 🔄 Update balances (atomic)
        await tx.balances.update({
          where: {
            user_id_currency_id: {
              user_id,
              currency_id: base_asset_id,
            },
          },
          data: {
            current_balance: {
              decrement: baseVolume.toFixed(pairData.quantity_decimal, 0),
            },
            locked_balance: {
              increment: baseVolume.toFixed(pairData.quantity_decimal, 0),
            },
          },
        });

        return currentBalance;
      });
    } catch (error: any) {
      console.log(error)
      return res.status(config.HTTP_SUCCESS).send({
        status_code: config.HTTP_SUCCESS,
        status: 0,
        message: error.message || "Transaction failed",
      });
    }


    await prisma.buy_sell_pro_limit_open.create({
      data: {
        user_id,
        pair_id: parseInt(pair_id),
        type: "SELL",
        base_quantity: baseVolume.toFixed(quantity_decimal, 0),
        quote_quantity: quoteQuantity.toFixed(price_decimal, 0),
        order_price: limit_price || "0",
        executed_base_quantity: "0",
        executed_quote_quantity: "0",
        stop_limit_price: stop_limit_price || "0",
        oco_stop_limit_price: null,
        order_id: OrderId,
        order_type: orderType,
        device: null,
        account_id: TradeAccount,
        api_id: api_id
      },
    });

    await prisma.users_transactions.create({
      data: {
        user_id: user_id,
        coin_id: pairData.base_asset_id,
        amount: baseVolume.toFixed(quantity_decimal, 0),
        opening: userBalance.toString(),
        closing: userBalance.minus(baseVolume).toString(),
        order_id: OrderId,
        type: "Dr",
        remarks: "Sell",
        description: JSON.stringify({ type: "sell order Placed", pair_id: pairData.id, pair_symbol, order_type, base_volume, limit_price }),
      },
    });

    let orderData: any;
    try {

      if (api_id === "binance") {
        const client = getAccountConfig(TradeAccount);
        let options: any = {
          newClientOrderId: OrderId,
        };

        if (orderType === "LIMIT") {
          options = {
            ...options,
            price: limit_price,
            quantity: baseVolume.toFixed(quantity_decimal, 0),
            timeInForce: TimeInForce.GTC,
          };
        } else if (orderType === "MARKET") {
          options = {
            ...options,
            quantity: baseVolume.toFixed(quantity_decimal, 0),
          };
        }


        orderData = await client.newOrder(
          pair_symbol,
          getSide("SELL"),
          getOrderType(orderType),
          options
        );

      } else if (api_id === "bitget") {
        // Place Bitget Order
        const bitgetBody = {
          symbol: pair_symbol,
          side: "sell",
          orderType: orderType.toLowerCase(),
          force: "gtc",
          price: limit_price || "0",
          size: baseVolume.toFixed(quantity_decimal, 0),
          clientOid: OrderId,
        };

        console.log('bitgetBody: ', bitgetBody);

        const method = "POST";
        const bitgetConfig: any = getBitgetConfig(TradeAccount);
        const bitgetHeaders = generateHeaders(method, bitgetConfig.orderPath, bitgetConfig.apiKey, bitgetConfig.apiPassPhrase, bitgetConfig.apiSecret, JSON.stringify(bitgetBody));

        const bitgetRes = await axios.post(bitgetConfig.baseUrl + bitgetConfig.orderPath, bitgetBody, { headers: bitgetHeaders });

        if (bitgetRes.data?.code === "00000") {
          orderData = {
            orderId: bitgetRes.data.data.orderId,
            clientOrderId: bitgetRes.data.data.clientOid,
            status: "NEW",
            origQty: bitgetBody.size,
            executedQty: "0",
            cummulativeQuoteQty: "0",
            price: bitgetBody.price,
            side: "SELL",
            type: orderType.toUpperCase(),
            transactTime: Date.now()
          };
        } else {
          throw new Error(JSON.stringify(bitgetRes.data));
        }
      }
    } catch (binanceError: any) {
      console.error("Binance Order Placement Error:", binanceError);
      await prisma.balances.update({
        where: {
          user_id_currency_id: {
            user_id: user_id,
            currency_id: pairData.base_asset_id,
          },
        },
        data: {
          current_balance: {
            increment: baseVolume.toString(),
          },
          locked_balance: {
            decrement: baseVolume.toString(),
          }
        },
      });
      await prisma.users_transactions.create({
        data: {
          user_id: user_id,
          coin_id: pairData.base_asset_id,
          amount: baseVolume.toFixed(quantity_decimal, 0),
          opening: userBalance.minus(baseVolume).toString(),
          closing: userBalance.toString(),
          order_id: OrderId,
          type: "Cr",
          remarks: "Sell",
          description: JSON.stringify({ type: "sell order revert", pair_id: pairData.id, pair_symbol, order_type, base_volume, limit_price }),
        },
      });
      await prisma.buy_sell_pro_limit_open.update({
        data: {
          status: "FAILED",
          response: JSON.stringify(binanceError),
        },
        where: {
          order_id: OrderId,
        },
      });

      return res.status(config.HTTP_SERVER_ERROR).send({
        status_code: config.HTTP_SERVER_ERROR,
        status: false,
        message: "Order failed to place.",
      });
    }

    const OrderResponse = orderData;
    console.log("Order Response:", OrderResponse);
    const status = orderData.status;

    // await prisma.$transaction([
    await prisma.buy_sell_pro_limit_open.update({
      data: {
        api_order_id: orderData.orderId.toString(),
        status: status
      },
      where: {
        order_id: orderData.clientOrderId,
      },
    }),
      await prisma.buy_sell_order_response.create({
        data: {
          order_id: orderData.clientOrderId,
          api_order_id: orderData.orderId.toString(),
          response: JSON.stringify(OrderResponse),
        },
      });
    // ]);

    const responseData = {
      order_id: orderData.clientOrderId,
      base_quantity: orderData.origQty,
      quote_quantity: orderData.cummulativeQuoteQty,
      order_price: orderData.price,
      type: orderData.side,
      order_type: orderData.type,
      executed_base_quantity: orderData.executedQty,
      executed_quote_quantity: orderData.cummulativeQuoteQty,
      status: orderData.status,
      created_at: orderData.transactTime,
    };

    // const location =  await getIplocation(ip_address);

    await prisma.activity_logs.create({
      data: {
        user_id,
        activity_type: "Placed Sell order",
        ip_address: ip_address,
        device_type,
        device_info,
        location: ""
      },
    });

    return res.status(config.HTTP_SUCCESS).send({
      status_code: config.HTTP_SUCCESS,
      status: "1",
      message: "Order Placed Successfully",
      Data: [responseData],
    });
  } catch (e) {
    console.log("error", e);
    return res.status(500).send({
      status_code: 500,
      status: false,
      msg: e,
      Data: []
    });
  }
};

export const placeBuyStopLimit = async (req: any, res: any) => {
  try {
    const {
      pair_id,
      base_volume,
      limit_price,
      stop_price,
      device_type,
      device_info,
      TradeAccount,
      api_id
    } = req.body;

    const { user_id } = req.body.user;

    const ip_address = req.headers["x-real-ip"];
    // const client = getAccountConfig(TradeAccount);
    const side = "BUY";

    if (!api_id || !["binance", "bitget"].includes(api_id)) {
      console.error("Invalid or missing api_id:", api_id);
      return res.status(config.HTTP_BAD_REQUEST).send({
        status_code: config.HTTP_BAD_REQUEST,
        status: "3",
        message: "Invalid or missing api_id. Supported values are 'binance' or 'bitget'.",
      });
    }

    const getPairData = await prisma.crypto_pair.findMany({
      where: { id: parseInt(pair_id) },
      select: {
        base_asset_id: true,
        quote_asset_id: true,
        id: true,
        pair_symbol: true,
        current_price: true,
        min_quote_qty: true,
        max_quote_qty: true,
        trade_fee: true,
        quantity_decimal: true,
        price_decimal: true,
        status: true,
      },
    });

    if (!getPairData.length) {
      return res.status(config.HTTP_BAD_REQUEST).send({
        status_code: config.HTTP_BAD_REQUEST,
        status: "3",
        message: "Invalid pair id",
      });
    }

    const pair = getPairData[0];
    const {
      pair_symbol,
      // quantity_decimal,
      min_quote_qty,
      max_quote_qty,
      quote_asset_id
    } = pair;

    const baseVol = new Big(base_volume);

    const quoteVol = baseVol.times(limit_price);

    if (quoteVol.lte(min_quote_qty) || quoteVol.gt(max_quote_qty)) {
      return res.status(config.HTTP_SUCCESS).send({
        status_code: config.HTTP_SUCCESS,
        status: 0,
        message: `Quote volume must be greater than ${min_quote_qty} and less than or equal to ${max_quote_qty}`,
      });
    }
    let marketPrice: Big = Big(0);
    const limitPrice = Big(limit_price);
    const stopPrice = Big(stop_price);

    if (api_id === "bitget") {
      console.log('Validating Bitget stop limit sell prices...');
      const symbolInfo = await getBitgetSymbolInfo(pair_symbol);
      if (!symbolInfo) throw new Error(`Symbol info not found for ${pair_symbol}`);

      // 2. Fetch current market price
      const CurrentmarketPrice = await getBitgetMarketPrice(pair_symbol);
      marketPrice = Big(CurrentmarketPrice);

      //3. Compute allowed price boundaries
      const buyLimitRatio = Big(symbolInfo.buyLimitPriceRatio || "0");
      const sellLimitRatio = Big(symbolInfo.sellLimitPriceRatio || "0");

      console.log('ratios: ', { buyLimitRatio, sellLimitRatio }, marketPrice.toString())
      const maxBuyPrice = marketPrice.times(Big(1).plus(buyLimitRatio));
      const minSellPrice = marketPrice.times(Big(1).minus(sellLimitRatio));
      console.log("minsellprice: ", minSellPrice.toString());
      console.log("limitprice: ", limitPrice.toString());
      console.log('marketPrice: ', marketPrice.toString());
      // console.log('max: ', { marketPrice, buyLimitRatio, sellLimitRatio, maxBuyPrice, minSellPrice.toString() }/)
      // 4. Validate
      if (side.toLowerCase() === "buy" && limitPrice.gt(maxBuyPrice)) {
        return res.status(config.HTTP_SUCCESS).send({
          status_code: config.HTTP_SUCCESS,
          status: 0,
          message: `${pair_symbol} buy price should be Less than ${maxBuyPrice.toString()}`,
        });
      }
    }

    const OrderId = GenerateUniqueID(10, randomUUID(), `${user_id}-`);

    let userBalance: Big;

    try {
      userBalance = await prisma.$transaction(async (tx) => {
        // 🔒 Lock the balance row for quote asset
        const [userAssetBalance]: any = await tx.$queryRawUnsafe(
          `SELECT current_balance FROM balances WHERE user_id = ? AND currency_id = ? FOR UPDATE`,
          user_id,
          quote_asset_id
        );

        if (!userAssetBalance) {
          throw new Error("User balance not found");
        }

        const currentBalance = Big(userAssetBalance.current_balance.toString());

        if (currentBalance.lt(quoteVol)) {
          throw new Error("Sorry, your quote balance is insufficient.");
        }

        // 🔁 Update balance atomically
        await tx.balances.update({
          where: {
            user_id_currency_id: {
              user_id,
              currency_id: quote_asset_id,
            },
          },
          data: {
            current_balance: {
              decrement: quoteVol.toString(),
            },
            locked_balance: {
              increment: quoteVol.toString(),
            },
          },
        });

        return currentBalance;
      });
    } catch (err: any) {
      return res.status(config.HTTP_SUCCESS).send({
        status_code: config.HTTP_SUCCESS,
        status: 0,
        message: err.message || "Transaction failed",
      });
    }


    await prisma.buy_sell_pro_limit_open.create({
      data: {
        user_id,
        pair_id: parseInt(pair_id),
        type: side,
        base_quantity: baseVol.toString(),
        quote_quantity: quoteVol.toString(),
        order_price: limitPrice.toString() || "0",
        executed_base_quantity: "0",
        executed_quote_quantity: "0",
        stop_limit_price: stopPrice.toString() || "0",
        oco_stop_limit_price: null,
        order_type: "STOP_LIMIT",
        order_id: OrderId,
        device: null,
        account_id: TradeAccount,
        api_id: api_id
      },
    });

    await prisma.users_transactions.create({
      data: {
        user_id,
        coin_id: quote_asset_id,
        amount: quoteVol.toString(),
        opening: userBalance.toString(),
        closing: userBalance.minus(quoteVol).toString(),
        order_id: OrderId,
        type: "Dr",
        remarks: "Buy",
        description: JSON.stringify({ type: "STOP LIMIT BUY", pair_id: pair.id, pair_symbol, base_volume, limit_price, stop_price }),
      },
    });

    let responseData;
    try {
      if (api_id === "binance") {
        const client = getAccountConfig(TradeAccount);
        const currentMarketPrice: any = await client.symbolPriceTicker({ symbol: pair_symbol });
        const marketPrice = Big(currentMarketPrice.price);


        let ordertype: any;
        if (stopPrice.lt(marketPrice)) {
          ordertype = "TAKE_PROFIT_LIMIT";
        } else {
          ordertype = "STOP_LOSS_LIMIT";
        }
        const options: any = {
          quantity: baseVol.toString(),
          price: limitPrice.toString(),
          stopPrice: stopPrice.toString(),
          newClientOrderId: OrderId,
          timeInForce: TimeInForce.GTC,
          recvWindow: 5000,
          timestamp: Date.now()
        };
        const orderResponse = await client.newOrder(
          pair_symbol,
          getSide(side),
          getOrderType(ordertype),
          options
        );
        await new Promise((resolve) => setTimeout(resolve, 1000));
        const orderData = await client.getOrder(orderResponse.symbol, {
          orderId: orderResponse.orderId
        });

        responseData = {
          order_id: orderData.clientOrderId,
          base_quantity: orderData.origQty,
          quote_quantity: orderData.cummulativeQuoteQty,
          order_price: orderData.price,
          stop_limit_price: stopPrice.toString(),
          type: orderData.side,
          order_type: orderData.type,
          executed_base_quantity: orderData.executedQty,
          executed_quote_quantity: orderData.cummulativeQuoteQty,
          status: orderData.status,
          created_at: orderData.time,
        };
      } else if (api_id === "bitget") {
        const bitgetConfig: any = getBitgetConfig(TradeAccount);
        const CurrentmarketPrice = await getBitgetMarketPrice(pair_symbol)
        const marketPrice = Big(CurrentmarketPrice);

        const bitgetBody = {
          symbol: pair_symbol,
          size: baseVol.toString(), // base quantity
          side: side.toLowerCase(), // 'buy'
          orderType: "limit", // Bitget supports "limit" only for plan order
          triggerPrice: stopPrice.toString(),
          price: limitPrice.toString(),
          force: "gtc",
          triggerType: stopPrice.lt(marketPrice) ? "fill_price" : "market_price", // you can adjust this logic
          clientOid: OrderId,
          timeInForceValue: "normal", // or "ioc" or "gtc"
          planType: stopPrice.lt(marketPrice) ? "profit_plan" : "loss_plan"
        };

        const method = "POST";
        const bitgetHeaders = generateHeaders(
          method,
          bitgetConfig.orderPath,
          bitgetConfig.apiKey,
          bitgetConfig.apiPassPhrase,
          bitgetConfig.apiSecret,
          JSON.stringify(bitgetBody)
        );

        const orderData = await axios.post(bitgetConfig.baseUrl + bitgetConfig.orderPath, bitgetBody, {
          headers: bitgetHeaders,
        });
        console.log("Bitget Response:", orderData.data);

        if (orderData.data?.code === "00000") {
          responseData = {
            order_id: orderData.data.data.clientOid,
            orderId: orderData.data.data.orderId,
            base_quantity: baseVol.toString(),
            quote_quantity: quoteVol.toString(),
            order_price: limitPrice.toString(),
            stop_limit_price: stopPrice.toString(),
            type: side.toUpperCase(),
            order_type: "STOP_LIMIT",
            executed_base_quantity: "0",
            executed_quote_quantity: "0",
            status: orderData.status,
            created_at: Date.now(),
          };
        } else {
          throw new Error(JSON.stringify(orderData.data));
        }
      } else {
        throw new Error("Invalid api_id provided.");
      }
    } catch (binanceError: any) {
      console.error("Binance Order Placement Error:", binanceError);
      await prisma.balances.update({
        where: {
          user_id_currency_id: {
            user_id: user_id,
            currency_id: quote_asset_id,
          },
        },
        data: {
          current_balance: {
            increment: quoteVol.toString(),
          },
          locked_balance: {
            decrement: quoteVol.toString(),
          }
        },
      });
      await prisma.users_transactions.create({
        data: {
          user_id,
          coin_id: quote_asset_id,
          amount: quoteVol.toString(),
          opening: userBalance.minus(quoteVol).toString(),
          closing: userBalance.toString(),
          order_id: OrderId,
          type: "Cr",
          remarks: "Buy",
          description: JSON.stringify({ type: "stop limit revert", pair_id: pair.id, pair_symbol, base_volume, limit_price, stop_price }),
        },
      });
      await prisma.buy_sell_pro_limit_open.update({
        data: {
          status: "FAILED",
          response: JSON.stringify(binanceError),
        },
        where: { order_id: OrderId },
      });

      return res.status(config.HTTP_SERVER_ERROR).send({
        status_code: config.HTTP_SERVER_ERROR,
        status: false,
        message: "Order failed to place.",
      });
    }

    //  const orderData: any = responseData;

    //  await prisma.buy_sell_order_response.create({
    //     data: {
    //       order_id: orderData.clientOrderId,
    //       api_order_id: orderData.orderId.toString(),
    //       response: JSON.stringify(orderData),
    //     },
    //   });


    // const location = await getIplocation(ip_address);
    await prisma.activity_logs.create({
      data: {
        user_id,
        activity_type: "Placed Buy stop limit order.",
        ip_address,
        device_type,
        device_info,
        location: ""
      },
    });

    return res.status(config.HTTP_SUCCESS).send({
      status_code: config.HTTP_SUCCESS,
      status: "1",
      message: "Order Placed Successfully",
      Data: [responseData],
    });

  } catch (e) {
    console.log(e);
    if (e === "Stop price would trigger immediately.") {
      return res.status(config.HTTP_SUCCESS).send({
        status_code: config.HTTP_SUCCESS,
        status: "0",
        message: "Stop price must be greater than market price.",
      });
    }
    return res.status(500).send({ status_code: 500, status: false, msg: e, Data: [] });
  }
};


async function getBitgetSymbolInfo(symbol: string) {
  try {
    const response = await axios.get("https://api.bitget.com/api/v2/spot/public/symbols");

    if (response.data?.code !== "00000") {
      throw new Error(`Bitget Symbol Info Error: ${response.data?.msg}`);
    }

    // Find the symbol info
    const symbolInfo = response.data.data.find(
      (item: any) => item.symbol.toUpperCase() === symbol.toUpperCase()
    );

    if (!symbolInfo) {
      throw new Error(`Symbol info not found for ${symbol}`);
    }

    return symbolInfo;
  } catch (err: any) {
    console.error("❌ Failed to fetch Bitget symbol info:", err.message);
    throw err;
  }
}


export const placeSellStopLimit = async (req: any, res: any) => {
  try {
    const {
      pair_id,
      base_volume,
      limit_price,
      stop_price,
      device_type,
      device_info,
      TradeAccount,
      api_id
    } = req.body;

    const { user_id } = req.body.user;

    const ip_address = req.headers["x-real-ip"] || req.connection.remoteAddress;
    const side = "SELL";

    if (!api_id || !["binance", "bitget"].includes(api_id)) {
      console.error("Invalid or missing api_id:", api_id);
      return res.status(config.HTTP_BAD_REQUEST).send({
        status_code: config.HTTP_BAD_REQUEST,
        status: "3",
        message: "Invalid or missing api_id. Supported values are 'binance' or 'bitget'.",
      });
    }

    const getPairData = await prisma.crypto_pair.findMany({
      where: { id: parseInt(pair_id) },
      select: {
        base_asset_id: true,
        quote_asset_id: true,
        id: true,
        pair_symbol: true,
        current_price: true,
        min_quote_qty: true,
        max_quote_qty: true,
        trade_fee: true,
        quantity_decimal: true,
        price_decimal: true,
        status: true,
      },
    });

    if (!getPairData.length) {
      return res.status(config.HTTP_BAD_REQUEST).send({
        status_code: config.HTTP_BAD_REQUEST,
        status: "3",
        message: "Invalid pair id",
      });
    }

    const pair = getPairData[0];
    const {
      base_asset_id,
      pair_symbol,
      min_quote_qty,
      max_quote_qty,
      quantity_decimal,
      price_decimal

    } = pair;


    const stopPrice = Big(stop_price);
    const baseVol = Big(base_volume);
    const limitPrice = Big(limit_price);
    const quoteVol = baseVol.times(limitPrice);

    if (
      quoteVol.lt(new Big(min_quote_qty)) ||
      quoteVol.gt(new Big(max_quote_qty))
    ) {
      return res.status(config.HTTP_SUCCESS).send({
        status_code: config.HTTP_SUCCESS,
        status: 0,
        message: `Quote volume must be greater than ${min_quote_qty} and less than or equal to ${max_quote_qty}`,
      });
    }
    let marketPrice: Big = new Big(0);
    if (api_id === "bitget") {
      console.log('Validating Bitget stop limit sell prices...');
      const symbolInfo = await getBitgetSymbolInfo(pair_symbol);
      if (!symbolInfo) throw new Error(`Symbol info not found for ${pair_symbol}`);

      // 2. Fetch current market price
      const CurrentmarketPrice = await getBitgetMarketPrice(pair_symbol);
      marketPrice = Big(CurrentmarketPrice);

      //3. Compute allowed price boundaries
      const buyLimitRatio = Big(symbolInfo.buyLimitPriceRatio || "0");
      const sellLimitRatio = Big(symbolInfo.sellLimitPriceRatio || "0");

      console.log('ratios: ', { buyLimitRatio, sellLimitRatio }, marketPrice.toString())
      const maxBuyPrice = marketPrice.times(Big(1).plus(buyLimitRatio));
      const minSellPrice = marketPrice.times(Big(1).minus(sellLimitRatio));
      console.log("minsellprice: ", minSellPrice.toString());
      console.log("limitprice: ", limitPrice.toString());
      console.log('marketPrice: ', marketPrice.toString());
      // console.log('max: ', { marketPrice, buyLimitRatio, sellLimitRatio, maxBuyPrice, minSellPrice.toString() }/)
      // 4. Validate
      if (side.toLowerCase() === "buy" && limitPrice.gt(maxBuyPrice)) {
        return res.status(config.HTTP_SUCCESS).send({
          status_code: config.HTTP_SUCCESS,
          status: 0,
          message: `${pair_symbol} buy price cannot be higher than ${maxBuyPrice.toString()}`,
        });
      }

      if (side.toLowerCase() === "sell" && limitPrice.lt(minSellPrice)) {
        console.log('limit price error: ', limitPrice.toString(), minSellPrice.toString());
        // throw new Error(`${pair_symbol} sell price cannot be lower than ${minSellPrice.toFixed(symbolInfo.pricePrecision)}`);
        return res.status(config.HTTP_SUCCESS).send({
          status_code: config.HTTP_SUCCESS,
          status: 0,
          message: `${pair_symbol} sell price should be Greater than ${minSellPrice.toString()}`,
        });
      }
    }


    const OrderId = GenerateUniqueID(10, randomUUID(), `${user_id}-`);

    let userBalance: Big;
    try {

      userBalance = await prisma.$transaction(async (tx) => {
        // 🔒 Lock base asset balance row
        const [userAssetBalance]: any = await tx.$queryRawUnsafe(
          `SELECT current_balance FROM balances WHERE user_id = ? AND currency_id = ? FOR UPDATE`,
          user_id,
          base_asset_id
        );

        if (!userAssetBalance) {
          throw new Error("User balance not found");
        }

        const currentBalance = Big(userAssetBalance.current_balance.toString());


        if (currentBalance.lt(baseVol)) {
          throw new Error("Sorry, your base balance is insufficient.");
        }

        // 🔁 Atomic balance update
        await tx.balances.update({
          where: {
            user_id_currency_id: {
              user_id,
              currency_id: base_asset_id,
            },
          },
          data: {
            current_balance: {
              decrement: baseVol.toFixed(quantity_decimal, 0),
            },
            locked_balance: {
              increment: baseVol.toFixed(quantity_decimal, 0),
            },
          },
        });

        return currentBalance;
      });
    } catch (error: any) {
      return res.status(config.HTTP_SUCCESS).send({
        status_code: config.HTTP_SUCCESS,
        status: 0,
        message: error.message || "Transaction failed",
      });
    }

    const quote_quantity = baseVol.times(limitPrice);

    await prisma.buy_sell_pro_limit_open.create({
      data: {
        user_id,
        pair_id: parseInt(pair_id),
        type: side,
        base_quantity: baseVol.toFixed(quantity_decimal, 0),
        quote_quantity: quote_quantity.toString(),
        order_price: limitPrice.toString(),
        executed_base_quantity: "0",
        executed_quote_quantity: "0",
        stop_limit_price: stopPrice.toFixed(price_decimal, 0),
        oco_stop_limit_price: null,
        order_id: OrderId,
        order_type: "STOP_LIMIT",
        device: null,
        account_id: TradeAccount,
        api_id: api_id
      },
    });

    await prisma.users_transactions.create({
      data: {
        user_id,
        coin_id: base_asset_id,
        amount: baseVol.toFixed(quantity_decimal, 0),
        opening: userBalance.toString(),
        closing: userBalance.minus(baseVol).toString(),
        order_id: OrderId,
        type: "Dr",
        remarks: "Sell",
        description: JSON.stringify({ type: "Stop limit sell", pair_id: pair.id, pair_symbol, order_type: "STOP_LIMIT", base_volume, limit_price, stop_price }),
      },
    });


    let orderResponse;
    try {
      if (api_id === "binance") {
        const client = getAccountConfig(TradeAccount);
        const currentMarketPrice: any = await client.symbolPriceTicker({ symbol: pair_symbol });
        const marketPrice = Big(currentMarketPrice.price);
        const ordertype = stopPrice.gt(marketPrice) ? "TAKE_PROFIT_LIMIT" : "STOP_LOSS_LIMIT";
        const options: any = {
          quantity: baseVol.toFixed(quantity_decimal, 0),
          price: limitPrice.toFixed(price_decimal, 0),
          stopPrice: stopPrice.toFixed(price_decimal, 0),
          newClientOrderId: OrderId,
          timeInForce: TimeInForce.GTC,
          recvWindow: 5000,
          timestamp: Date.now(),
        };
        const orderRes = await client.newOrder(
          pair_symbol,
          getSide(side),
          getOrderType(ordertype),
          options
        );
        await new Promise((resolve) => setTimeout(resolve, 1000));
        const orderData = await client.getOrder(pair_symbol, {
          orderId: orderRes.orderId,
        });
        orderResponse = {
          order_id: orderData.clientOrderId,
          orderId: orderData.orderId.toString(),
          base_quantity: orderData.origQty,
          quote_quantity: orderData.cummulativeQuoteQty,
          order_price: orderData.price,
          stop_limit_price: stopPrice.toString(),
          type: orderData.side,
          order_type: orderData.type,
          executed_base_quantity: orderData.executedQty,
          executed_quote_quantity: orderData.cummulativeQuoteQty,
          status: orderData.status,
          created_at: orderData.time,
        };
      } else if (api_id === "bitget") {
        // Place Bitget Order
        const bitgetConfig: any = getBitgetConfig(TradeAccount);


        const bitgetBody = {
          symbol: pair_symbol,
          size: baseVol.toFixed(quantity_decimal, 0),
          side: side.toLowerCase(),
          orderType: "limit",
          force: "gtc",
          triggerPrice: stopPrice.toFixed(price_decimal, 0),
          price: limitPrice.toFixed(price_decimal, 0),
          triggerType: stopPrice.gt(marketPrice) ? "fill_price" : "market_price",
          clientOid: OrderId,
          timeInForceValue: "normal",
          planType: stopPrice.gt(marketPrice) ? "profit_plan" : "loss_plan"
        };
        console.log('bitgetBody: ', bitgetBody);
        const method = "POST";
        const bitgetHeaders = generateHeaders(
          method,
          bitgetConfig.orderPath,
          bitgetConfig.apiKey,
          bitgetConfig.apiPassPhrase,
          bitgetConfig.apiSecret,
          JSON.stringify(bitgetBody)
        );
        console.log('bitgetHeaders: ', bitgetHeaders);
        const orderData = await axios.post(bitgetConfig.baseUrl + bitgetConfig.orderPath, bitgetBody, {
          headers: bitgetHeaders,
        });

        console.log("Bitget Response:", orderData.data);

        if (orderData.data?.code === "00000") {
          orderResponse = {
            order_id: orderData.data.data.clientOid,
            orderId: orderData.data.data.orderId,
            base_quantity: baseVol.toString(),
            quote_quantity: quoteVol.toString(),
            order_price: limitPrice.toString(),
            stop_limit_price: stopPrice.toString(),
            type: side.toUpperCase(),
            order_type: "STOP_LIMIT",
            executed_base_quantity: "0",
            executed_quote_quantity: "0",
            status: orderData.status,
            created_at: Date.now(),
          };
        } else {
          throw new Error(JSON.stringify(orderData.data));
        }
      }
    } catch (binanceError: any) {
      console.error("Order Placement Error:", binanceError);
      await prisma.balances.update({
        where: {
          user_id_currency_id: {
            user_id: user_id,
            currency_id: base_asset_id,
          },
        },
        data: {
          current_balance: {
            increment: baseVol.toFixed(quantity_decimal, 0),
          },
          locked_balance: {
            decrement: baseVol.toFixed(quantity_decimal, 0),
          }
        },
      });
      await prisma.users_transactions.create({
        data: {
          user_id,
          coin_id: base_asset_id,
          amount: baseVol.toFixed(quantity_decimal, 0),
          opening: userBalance.minus(baseVol).toString(),
          closing: userBalance.toString(),
          order_id: OrderId,
          type: "Cr",
          remarks: "Sell",
          description: JSON.stringify({ type: "Stop limit sell revert", pair_id: pair.id, pair_symbol, order_type: "STOP_LIMIT", base_volume, limit_price, stop_price }),
        },
      });
      await prisma.buy_sell_pro_limit_open.update({
        data: {
          status: "FAILED",
          response: JSON.stringify(binanceError),
        },
        where: {
          order_id: OrderId,
        },
      });

      return res.status(config.HTTP_SERVER_ERROR).send({
        status_code: config.HTTP_SERVER_ERROR,
        status: false,
        message: "Order failed to place.",
      });
    }

    // const orderData: any = orderResponse;

    //  await prisma.buy_sell_order_response.create({
    //     data: {
    //       order_id: orderData.clientOrderId,
    //       api_order_id: orderData.orderId.toString(),
    //       response: JSON.stringify(orderData),
    //     },
    //   });


    // const location = await getIplocation(ip_address);
    await prisma.activity_logs.create({
      data: {
        user_id,
        activity_type: "Placed sell stop limit order.",
        ip_address,
        device_type,
        device_info,
        location: "",
      },
    });

    return res.status(config.HTTP_SUCCESS).send({
      status_code: config.HTTP_SUCCESS,
      status: "1",
      message: "Order Placed Successfully",
      Data: [orderResponse],
    });

  } catch (e) {
    console.error(e);
    if (e === "Stop price would trigger immediately.") {
      return res.status(config.HTTP_SUCCESS).send({
        status_code: config.HTTP_SUCCESS,
        status: "0",
        message: "Stop price must be greater than market price.",
      });
    }

    return res.status(500).send({ status_code: 500, status: false, msg: e, Data: [] });
  }
};

export const cancelOrder = async (req: any, res: any) => {
  try {
    const reqBody = req.body;
    const { order_id, pair_id, device_type, device_info } = reqBody;

    const { user_id } = req.body.user;

    if (!user_id || !pair_id || !order_id || !device_type || !device_info) {
      return res.status(400).send({
        status_code: 400,
        status: "0",
        message: "Please provide all fields.",
        Data: [],
      });
    }

    const ip_address = req.headers["x-real-ip"];

    const getPairData = await prisma.buy_sell_pro_limit_open.findFirst({
      where: {
        order_id: order_id,
        status: {
          in: ["NEW", "PARTIALLY_FILLED", "OPEN"],
        },
      },
      select: {
        status: true,
        type: true,
        account_id: true,
        api_id: true,
      },
    });

    if (!getPairData) {
      return res.status(400).send({
        status_code: 400,
        status: "0",
        message: "Invalid Order Id or Order Already Cancelled",
        Data: [],
      });
    }

    const order_type = getPairData.type;
    const api_id = getPairData.api_id;
    const accountName = getPairData.account_id;

    const pair_data = await prisma.crypto_pair.findFirst({
      where: { id: parseInt(pair_id) },
      select: {
        pair_symbol: true,
        base_asset_id: true,
        quote_asset_id: true,
        price_decimal: true,
        quantity_decimal: true,
      },
    });

    if (!pair_data) {
      return res.status(400).send({
        status_code: 400,
        status: "0",
        message: "Invalid Pair Id",
        Data: [],
      });
    }

    const symbol = pair_data.pair_symbol;


    let orderData: any;
    if (api_id == "binance") {
      const client = getAccountConfig(accountName);
      orderData = await client.cancelOrder(symbol, {
        origClientOrderId: order_id,
      });
    } else if (api_id == "bitget") {
      // Bitget order cancel
      const method = "POST";
      const bitgetConfig: any = getBitgetConfig(accountName);

      const url = bitgetConfig.baseUrl + bitgetConfig.cancelOrderPath;
      const body = JSON.stringify({ symbol, clientOid: order_id });
      const headers = generateHeaders(
        method,
        bitgetConfig.cancelOrderPath,
        bitgetConfig.apiKey,
        bitgetConfig.apiPassPhrase,
        bitgetConfig.apiSecret,
        body
      );

      const response = await axios.post(url, JSON.parse(body), { headers });

      if (response.data.code !== "00000") {
        return res.status(config.HTTP_BAD_REQUEST).send({
          status_code: config.HTTP_BAD_REQUEST,
          status: "0",
          message: response.data.msg || "Bitget cancel failed",
          Data: [],
        });
      }

      // Step 2: Get Full Order Info
      const orderInfoPath = bitgetConfig.orderInfoPath;
      const BASE_URL = bitgetConfig.baseUrl;
      const query = `symbol=${symbol}&clientOid=${order_id}`;
      const infoHeaders = generateHeaders(
        "GET",
        `${orderInfoPath}?${query}`,
        bitgetConfig.apiKey,
        bitgetConfig.apiPassPhrase,
        bitgetConfig.apiSecret,
        ""
      )

      const orderInfoRes = await axios.get(`${BASE_URL}${orderInfoPath}?${query}`, {
        headers: infoHeaders,
      });

      const orderInfo = orderInfoRes.data?.data?.[0];

      const status = orderInfo?.status == "cancelled" ? "CANCELED" : "NOTCANCELED";

      orderData = {
        status: status,
        origClientOrderId: orderInfo.clientOid,
        origQty: orderInfo.size,
        executedQty: orderInfo.baseVolume || "0",
        price: orderInfo.price || "0",
        cummulativeQuoteQty: orderInfo.quoteVolume || "0",
        transactTime: parseInt(orderInfo.uTime),
        side: orderInfo.side?.toUpperCase() || "BUY",
        type: orderInfo.orderType?.toUpperCase() || "LIMIT",
      };
    } else {
      return res.status(config.HTTP_BAD_REQUEST).send({
        status_code: config.HTTP_BAD_REQUEST,
        status: "0",
        message: "Invalid API Id",
        Data: [],
      });
    }

    if (orderData.status !== "CANCELED") {
      return res.status(config.HTTP_BAD_REQUEST).send({
        status_code: config.HTTP_BAD_REQUEST,
        status: "0",
        message: "Order could not be cancelled",
        Data: [],
      });
    }

    if (orderData.status === "CANCELED") {




      await prisma.buy_sell_order_response.create({
        data: {
          order_id: order_id,
          response: JSON.stringify(orderData),
        },
      });


      const responseData: any = {
        order_id: orderData.origClientOrderId,
        base_quantity: orderData.origQty,
        quote_quantity: orderData.cummulativeQuoteQty,
        order_price: orderData.price,
        type: orderData.side,
        order_type: orderData.type,
        executed_base_quantity: orderData.executedQty,
        executed_quote_quantity: orderData.cummulativeQuoteQty,
        status: orderData.status,
        created_at: orderData.transactTime,
      };

      // const location = await getIplocation(ip_address);

      await prisma.activity_logs.create({
        data: {
          user_id: user_id,
          activity_type: `cancelled ${order_type} order`,
          ip_address: ip_address,
          device_type: device_type,
          device_info: device_info,
          location: "",
        },
      });

      return res.status(config.HTTP_SUCCESS).send({
        status_code: config.HTTP_SUCCESS,
        status: "1",
        message: "Order Canceled Successfully",
        Data: [responseData],
      });
    }

    // If not cancelled (fallback)
    return res.status(400).send({
      status_code: 400,
      status: "0",
      message: "Order could not be cancelled",
      Data: [],
    });
  } catch (e: any) {
    console.error("Error in cancelOrder:", e);
    if (e.response?.data?.code === "43001") {
      return res.status(config.HTTP_SUCCESS).send({
        status_code: config.HTTP_SUCCESS,
        status: 0,
        message: "Order already cancelled or does not exist.",
        Data: [],
      });
    }
    return res.status(500).send({
      status_code: 500,
      status: false,
      msg: e,
      Data: [],
    });
  }
};

async function getBitgetMarketPrice(symbol: string) {
  try {
    const response = await axios.get(`https://api.bitget.com/api/v2/spot/market/tickers`, {
      params: { symbol },
    });
    console.log("✅ Market Price Response:", response.data);

    if (response.data?.code === "00000") {
      const price = response.data.data[0].lastPr; // Last traded price
      console.log(`✅ Market price for ${symbol}:`, price);
      return price;
    } else {
      throw new Error(`Bitget API Error: ${response.data?.msg}`);
    }
  } catch (err: any) {
    console.error("Failed to fetch Bitget market price:", err.message);
    throw err;
  }
}


export function formatDate(timestamp: BigInt | number): string {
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

export const get_open_orders = async (req: any, res: any) => {
  try {
    const { pair_id } = req.query;
    const { user_id } = req.body.user;
    if (!user_id) {
      return res
        .status(400)
        .send({ status_code: 400, status: "3", msg: "provide user id" });
    }

    if (!pair_id) {
      return res
        .status(400)
        .send({ status_code: 400, status: "3", msg: "provide pair id" });
    }

    const data = await prisma.buy_sell_pro_limit_open.findMany({
      where: {
        user_id: user_id,
        pair_id: parseInt(pair_id),
        status: { in: ["OPEN", "NEW", "PARTIALLY_FILLED"] },
      },
      orderBy: {
        // assuming you want to sort by a specific field, e.g. "created_at"
        created_at: "desc",
      },
    });

    const responseFormat: Array<any> = [];
    data.forEach((item: any) => {
      responseFormat.push({
        user_id: item.user_id,
        order_id: item.order_id,
        pair_id: item.pair_id,
        type: item.type,
        order_type: item.order_type,
        base_quantity: item.base_quantity,
        quote_quantity: item.quote_quantity,
        order_price: item.order_price,
        stop_limit_price: item.stop_limit_price,
        oco_stop_limit_price: item.oco_stop_limit_price,
        executed_base_quantity: item.executed_base_quantity,
        executed_quote_quantity: item.executed_quote_quantity,
        status: item.status,
        created_at: item.created_at,
        updated_at: item.updated_at,
      });
    });
    return res.status(200).send({
      status_code: 200,
      status: "1",
      message: "Open orders of all user.",
      data: responseFormat,
    });
  } catch (e) {
    console.log(e);
    return res
      .status(500)
      .send({ status_code: 500, status: false, msg: e, Data: [] });
  }
};

export const get_pair_data = async (req: any, res: any) => {
  try {
    const { user_id, pair_id } = req.query;
    if (!user_id) {
      return res
        .status(400)
        .send({ status_code: 400, status: "3", msg: "provide user id" });
    }

    if (!pair_id) {
      return res
        .status(400)
        .send({ status_code: 400, status: "3", msg: "provide pair id" });
    }

    const data = await prisma.crypto_pair.findMany({
      where: {
        id: parseInt(pair_id),
      },
      orderBy: {
        // assuming you want to sort by a specific field, e.g. "created_at"
        created_at: "desc",
      },
    });

    return res.status(200).send({
      status_code: 200,
      status: "1",
      message: "Open orders of all user.",
      data: data,
    });
  } catch (e) {
    console.log(e);
    return res
      .status(500)
      .send({ status_code: 500, status: false, msg: e, Data: [] });
  }
};

export const rawQuery = async (req: any, res: any) => {
  try {
    const { user_id } = req.query;
    console.log("user_id", user_id);
    const OrderId = GenerateUniqueID(16, randomUUID(), "");

    let query = `INSERT INTO crypto_pair (
      base_asset_id,
      quote_asset_id,
      pair_symbol,
      current_price,
      min_base_qty,
      max_base_qty,
      min_quote_qty,
      max_quote_qty,
      trade_fee,
      quantity_decimal,
      price_decimal,
      status,
      created_at
    )
    SELECT
      ${OrderId},
      c.currency_id,
      (SELECT currency_id FROM currencies WHERE symbol = 'USDT'),
      c.symbol + 'USDT',
      c.usdtprice,
      0.001,
      1000,
      1,
      1000,
      0.1,
      c.qty_decimal,
      c.price_decimal,
      c.status,
      DATE.now()
    FROM
      currencies c
    WHERE
      c.symbol != 'USDT'`;

    const result = await prisma.$queryRawUnsafe(query);

    return res.status(200).send({
      status_code: 200,
      status: true,
      msg: "Raw Query",
      Data: [result],
    });
  } catch (e) {
    return res
      .status(500)
      .send({ status_code: 500, status: false, msg: e, Data: [] });
  }
};

export const coinTradingPairs = async (req: any, res: any) => {
  try {
    const { currency_id } = req.query;
    console.log("currency_id", currency_id);

    if (!currency_id) {
      return res.status(200).send({
        status_code: 200,
        status: "0",
        msg: "provide currency_id",
      });
    }

    const data = await prisma.$queryRaw`
      SELECT 
        cp.id as pair_id,
        cp.base_asset_id,
        cp.quote_asset_id,
        cp.pair_symbol,
        cp.current_price,
        cp.change_in_price,
        cp.quantity_decimal,
        cp.price_decimal,
        cp.api_id,
        base.symbol AS base_asset_symbol,
        quote.symbol AS quote_asset_symbol
      FROM crypto_pair cp
      JOIN currencies base ON cp.base_asset_id = base.currency_id
      JOIN currencies quote ON cp.quote_asset_id = quote.currency_id
      WHERE 
        cp.base_asset_id = ${currency_id} AND cp.trade_status=1
        OR (cp.quote_asset_id = ${currency_id} AND cp.popular = 1 AND cp.trade_status=1);`

    return res.status(200).send({
      status_code: 200,
      status: "1",
      data: data,
    })

  } catch (e) {
    console.log(e);
    return res.status(500).send({
      status_code: 500,
      status: false,
      msg: e,
      Data: [],
    })
  }
};


export default {
  buyAssetPro: placeBuyOrder,
};
