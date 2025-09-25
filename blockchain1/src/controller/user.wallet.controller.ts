import { Request, Response } from "express";
import axios from "axios";
import dotenv from "dotenv";
// import winston from "winston";
import { globalPrisma, shardPrisma } from "../config/prisma.client";
// import { IWalletHistory } from '../types/models.types';
import { get_pair_data } from "../model/db_query";
import defaults from "../config/defaults";
import crypto from 'crypto';
import config from "../config/defaults";

import {
  IBuySellOrder,
  ITradeData,
  ITradeHistory,
  ICoinId,
} from "../types/models.types";
import { validateIntegerStringOnly } from "../utility/utility.functions";

// const prisma = new PrismaClient();

dotenv.config();

/*----- Get Buy Sell Balance -----*/
export const getBuySellBalance = async (req: Request, res: Response) => {
  try {
    const { user_id: user_id } = req.body.user;
    const { pair_id } = req.body;
console.log('pair_id', pair_id)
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
console.log('validateIntegerStringOnly(pair_id.toString())', validateIntegerStringOnly(pair_id.toString()))
    const validatePairId = validateIntegerStringOnly(pair_id.toString())
    if (validatePairId) {
      return res.status(200).json({
        status: "0",
        message: "Invalid pair id.",
      });
    }
console.log('before get_pair_data')
    const bal_data: any = await get_pair_data(pair_id, user_id);
console.log('bal_data', bal_data)
    // send fetched data to user
    return res.status(200).json({
      status: "1",
      data: {
        quote_balance: bal_data.quote_asset_balance ?? 0,
        base_balance: bal_data.base_asset_balance ?? 0,
        qty_decimal: bal_data.qty_decimal,
        price_decimal: bal_data.price_decimal,
        min_base: bal_data.min_base_qty,
        max_base: bal_data.max_base_qty,
        min_quote: bal_data.min_quote_qty,
        max_quote: bal_data.max_quote_qty
      },
    });
  } catch (err: any) {
    console.log(err);
    res.status(500).json({ status: "0", message: err.message });
  }
};

// api to get currency balance 
export const getCurrencyBalance = async (req: Request, res: Response) => {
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

    const balanceData = await shardPrisma.balances.findFirst({
      where: {
        user_id,
        currency_id: currency_id as string, // Ensure currency_id is a string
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
  } catch (err: any) {
    console.log(err);
    res.status(500).json({ status: "0", message: err.message });
  }
};

export function generateRandomOrderId(): string {
  const timestamp = new Date().getTime();
  const randomPart = Math.floor(Math.random() * 1000000);
  return `${timestamp}${randomPart}`;
}

// Function to convert Unix timestamp to yyyy-mm-dd hh-mm-ss format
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
};

/*----- Get All Buy Sell Order -------*/
export const getAllBuySellOrder = async (req: Request, res: Response) => {
  const { user_id: user_id } = req.body.user;
  const  {pair_id}  = req.query
  console.log('pair_id12', pair_id)
  try {
    // remove symbol,order type
    if (!user_id) {
      return res.status(200).json({
        status: "0",
        message: "You are not authorized or user not present",
      });
    }

    let result: IBuySellOrder[];
console.log('pair_id', 1)
    if (pair_id !== undefined && pair_id !== null && pair_id !== "") {
      const validatePairId = validateIntegerStringOnly(pair_id.toString())
      if (validatePairId) {
        console.log('pair_id is not valid', pair_id)
        return res.status(200).json({
          status: "0",
          message: "Invalid pair id.",
        });
      }
      console.log(2)
      result = await globalPrisma.$queryRaw`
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

      const resultWithIcon = result.map((item: IBuySellOrder) => {
        return {
          ...item,
          icon: `${config.ICON_URL}${item.icon}`,
          date_time: formatDate(item.date_time), // Format date
        };
      });
      console.log('resultWithIcon', resultWithIcon) 
      // send fetched data to user
      return res.status(200).json({
        status: "1",
        data: resultWithIcon,
      });
    }

    result = await globalPrisma.$queryRaw`
    SELECT cur.symbol as fee_symbol,bs.id,cc.icon,bs.fee_currency,cc.pair_symbol,bs.type,bs.stop_limit_price,bs.order_price,bs.base_quantity,bs.quote_quantity,bs.executed_quote_quantity,bs.final_amount,bs.executed_base_quantity,bs.status,bs.order_type,bs.buy_sell_fees as fees,bs.created_at as date_time,bs.order_id 
    FROM buy_sell_pro_limit_open AS bs    
    JOIN crypto_pair AS cc ON bs.pair_id=cc.id
    LEFT JOIN 
    currencies AS cur ON bs.fee_currency = cur.currency_id
    WHERE bs.user_id=${user_id} and bs.status IN ("FILLED", "CANCELLED")  Order by bs.id DESC;`;
console.log('result2', result)
    const resultWithIcon = result.map((item: IBuySellOrder) => {
      return {
        ...item,
        icon: `${config.ICON_URL}${item.icon}`,
        date_time: formatDate(item.date_time), // Format date
      };
    });

    console.log('resultWithIcon', resultWithIcon)
    // send fetched data to user
    return res.status(200).json({
      status: "1",
      data: resultWithIcon,
    });
  } catch (error: any) {
    res.status(200).json({ status: "0", message: error.message });
  }
};

/*----- Get Buy Sell Fees -------*/
export const getBuySellFees = async (req: Request, res: Response) => {
  const { id: user_id } = req.body.user;

  try {
    if (!user_id) {
      return res.json({
        status: "0",
        message: "You are not authorized or user not present",
      });
    }

    const result = await globalPrisma.$queryRaw`
    SELECT * from fees;`;

    // send fetched data to user
    res.status(200).json({
      status: "1",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({ status: "0", message: error.message });
  }
};

/*----- Get Average Price Order -------*/
export const getAvgPriceOrder = async (req: Request, res: Response) => {
  const { id: user_id } = req.body.user;

  const { order_id } = req.body;

  try {
    if (!user_id) {
      return res.json({
        status: "0",
        message: "You are not authorized or user not present",
      });
    }

    const avgPrice = await shardPrisma.$queryRaw`
     SELECT AVG(usdt_price) AS average_usdt_price
     FROM buy_sell_pro_in_order
     WHERE order_id = ${order_id};
    `;

    // send fetched data to user
    res.status(200).json({
      status: "1",
      data: avgPrice,
    });
  } catch (error: any) {
    res.status(200).json({ status: "0", message: error.message });
  }
};

export const getAllCurrenciesBalance = async (req: Request, res: Response) => {
  const { user_id: user_id }: { user_id: string } = req.body.user;

  try {
    const currenciesWithBalances: any = await globalPrisma.$queryRaw`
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
    let coin_price: any;
    let btc_decimal = 0;
    let usdt_decimal = 0;

    const formattedData = currenciesWithBalances.map((currency: any) => {
      if (currency.symbol === "BTC") {
        coin_price = currency.usdtprice;
        btc_decimal = currency.qty_decimal;
      }
      if (currency.symbol === "USDT") {
        usdt_decimal = currency.qty_decimal;
      }
      const balance: any = currency.main_balance ? currency.main_balance : 0.0;
      const unavailable_balance: any = currency.unavailable_balance ? currency.unavailable_balance : 0.0;
      const usdtPrice: any = currency.usdtprice;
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

    formattedData.sort((a: any, b: any) => b.usdtInvested - a.usdtInvested);

    const finalData = formattedData.map((item: any) => ({
      ...item,
      usdtInvested: Number(item.usdtInvested.toFixed(6)), // <= round to 6 decimals
    }));

    //update usdtInvestedSum in db
    await globalPrisma.users.update({
      where: {
        user_id: user_id,
      },
      data: {
        estimate_holdings_usd: usdtInvestedSum,
      },
    });

    return res.status(200).json({
      status: "1",
      iconPath: `${defaults.ICON_URL}`,
      iconPath1: `${defaults.ICON_URL1}`,
      totalBalance: (usdtInvestedSum).toFixed(2),
      btc_decimal: btc_decimal,
      usdt_decimal: usdt_decimal,
      totalCoinBalance: (usdtInvestedSum / coin_price).toFixed(8),
      data: finalData,
    });
  } catch (error: any) {
    console.log(error);
    res.status(500).send({ status: "0", message: error.message });
  }
};

export const getDepositWithdrawList = async (req: Request, res: Response) => {
  const { user_id: user_id }: { user_id: string } = req.body.user;
  const { type: type } = req.query;

  try {
    if (type !== 'deposit' && type !== 'withdraw') {
      return res.status(400).send({
        status: "3",
        message: "Invalid type parameter. Expected 'deposit' or 'withdraw'.",
      });
    }

    const currenciesWithBalances: any = type === "deposit"
      ? await globalPrisma.$queryRaw`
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
      : await globalPrisma.$queryRaw`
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
      iconPath: `${defaults.ICON_URL}`,
      data: currenciesWithBalances,
    });
  } catch (error: any) {
    console.log(error);
    res.status(500).send({ status: "0", message: error.message });
  }
};

export const getAllNetwork = async (req: Request, res: Response) => {
  const { user_id: user_id }: { user_id: string } = req.body.user;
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
    const networkData = type === "deposit" ? await globalPrisma.$queryRaw`SELECT 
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
      await globalPrisma.$queryRaw`SELECT 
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
  catch (error: any) {
    console.log(error);
    res.status(500).send({ status: "0", message: error.message });
  }
};

/**
 * Generate a unique XRP memo tag (unsigned 32-bit integer).
 */
function generateXrpMemoTag() {
  // Combine current timestamp and random bytes
  const input = `${Date.now()}-${crypto.randomBytes(8).toString('hex')}`;

  // Hash the input using SHA256
  const hash = crypto.createHash('sha256').update(input).digest();

  // Convert first 4 bytes of hash to unsigned 32-bit integer
  const memoTag = hash.readUInt32BE(0); // 0 to 4294967295

  return memoTag;
}

export const getUserWalletAddress = async (req: Request, res: Response) => {
  try {
    const { user_id }: { user_id: string } = req.body.user || {};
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
    const keyValue: any = {};

    if (evm_compatible === "ONE") {
      keyValue.evm_compatible = evm_compatible;
    } else {
      keyValue.chain_id = Number(chain_id);
    }

    const existingWallet = await shardPrisma.user_wallet.findFirst({
      where: {
        user_id: user_id,
        ...keyValue, // Spread the dynamic keys into the where clause
      },
      select: {
        address: true,
        memo: true
      },
    });

    console.log('existingwallet: ', existingWallet)


    if (existingWallet) {
      return res.status(200).json({ status: "1", data: existingWallet });
    }

    if (chain_id == "1600") {

      const getXRPAddress: any = await globalPrisma.currency_network.findFirst({
        select: {
          address: true
        },
        where: {
          network_id: 1600
        }
      })

      const generatedMemo = generateXrpMemoTag()

      await shardPrisma.user_wallet.create({
        data: {
          user_id: user_id,
          chain_id: Number(chain_id),
          memo: generatedMemo.toString(),
          address: getXRPAddress?.address,
          evm_compatible: evm_compatible
        }
      })

      return res.status(defaults.HTTP_SUCCESS).send({
        status: "1",
        data: {
          address: getXRPAddress?.address,
          memo: generatedMemo
        }
      })
    }
    const getChainData = await globalPrisma.chains.findFirst({
      where: {
        chain_id: chain_id
      },
      select: {
        deposit_chain_name: true,
      }
    })

    console.log("getChainData", getChainData)


    const url = defaults.Wallet_server_getAddress_url;
    const headers = {
      'Authorization': `Bearer ${defaults.wallet_server_token}`,
      'Content-Type': 'application/json'
    };
    const body = {
      chain_name: getChainData?.deposit_chain_name,
      evm_compatible: evm_compatible === "ONE" ? 1 : 0
    };
    console.log("url", url)
    console.log("headers", headers)
    console.log("body", body)

    const response = await axios.post(url, body, { headers })
    console.log("reponse", response.data)
    if (response?.data?.success == "1") {
      const newWallet = await shardPrisma.user_wallet.create({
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
    } else {
      return res.status(500).json({ status: "0", message: "Failed to get address from wallet server" });
    }
  } catch (error: any) {
    console.error("getUserWalletAddress error:", error);
    return res.status(500).json({ status: "0", message: "Internal Server Error", error: error.message });
  }
};


export const getSymbolFunds = async (req: Request, res: Response) => {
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
    const currencyData = await shardPrisma.balances.findMany({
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
      available: currencyData[0]?.current_balance ?? 0.0,
      unavailable: currencyData[0]?.locked_balance ?? 0.0,
    };

    return res.status(200).json({
      status: "1",
      data: [data],
    });
  } catch (error) {
    console.error("Error fetching data:", (error as Error).message);
    res.status(500).send({
      status: "0",
      message: "Unable to fetch data from Binance API",
    });
  }
};

// Get Trades Data
export const getTrades = async (req: Request, res: Response) => {
  const { id: user_id } = req.body.user;

  const { symbol } = req.body;

  try {
    if (!user_id) {
      return res.status(400).json({
        status: "3",
        message: "You are not authorized or user not present",
      });
    }

    const arrayCoinId: ICoinId[] =
      await globalPrisma.$queryRaw`SELECT id from currencies where symbol=${symbol.toUpperCase()}`;
    const coin_id = arrayCoinId[0].currency_id;

    // use buy sell order
    const tradeData: ITradeData[] = await shardPrisma.$queryRaw`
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
  } catch (error: any) {
    res.status(500).json({ status: "0", message: error.message });
  }
};

// Get Trade History data
export const getTradeHistory = async (req: Request, res: Response) => {
  const { id: user_id } = req.body.user;

  //const { type } = req.body;

  try {
    if (!user_id) {
      return res.status(400).json({
        status: "3",
        message: "You are not authorized or user not present",
      });
    }

    const tradeHistData: ITradeHistory[] = await globalPrisma.$queryRaw`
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
          totalInUsdt:
            parseFloat(trade.quantity) * parseFloat(trade.usdt_price),
          timestamp: trade.date_time,
        };
      })
      .sort((a, b) => parseFloat(b.timestamp) - parseFloat(a.timestamp));

    res.status(200).json({
      status: "1",
      data: formattedData,
    });
  } catch (error: any) {
    res.status(500).json({ status: "0", message: error.message });
  }
};

export const getAllCurrenciesSymbol = async (_req: Request, res: Response) => {
  try {
    const currencies = await globalPrisma.currencies.findMany({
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
    const formattedCurrencies = currencies.map((currency) => ({
      ...currency,
      icon: `${defaults.ICON_URL}${currency.icon}`,
    }));


    return res.status(200).json({
      status: "1",
      data: formattedCurrencies,
    });
  } catch (error: any) {
    console.error("Error fetching currencies:", error.message);
    res.status(500).json({ status: "0", message: "Internal Server Error" });
  }
};
