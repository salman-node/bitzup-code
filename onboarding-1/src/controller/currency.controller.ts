import { Request, Response } from "express";
import { globalPrisma , shardPrisma } from "../config/prisma.client";
import defaults from "../config/defaults";
import Big from "big.js";


export const getPriceData = async (req: Request, res: Response) => {
  try {
    const { symbol } = req.query
    let pairs;

    if (symbol && symbol.length) {
      // get pair_symbol from db
      pairs = await globalPrisma.crypto_pair.findFirst({
        select: {
          pair_symbol: true,
          current_price: true,
          change_in_price: true
        },
        where: {
          pair_symbol: symbol.toString()
        }
      });
      return res.status(200).json(pairs);
    }

    // get pair_symbol from db
    pairs = await globalPrisma.crypto_pair.findMany({
      select: {
        pair_symbol: true,
        current_price: true,
        change_in_price: true
      },
    });
    return res.status(200).json(pairs);
  } catch (error) {
    console.error("Error fetching data:", (error as Error).message);
    res.status(500).json({
      status: "0",
      message: "Unable to fetch data from Binance API",
    });
  };
};


/*----- Add Favorites Cryptocurrency -----*/
export const addFavorite = async (req: Request, res: Response) => {
  try {
    const { user_id: userId }: { user_id: string } = req.body.user;
    const { pair_id, type } = req.body;

    if (!userId) {
      return res.status(400).send({
        status: "3",
        message: "You are not authorized or user not present",
      });
    }

    // field validation
    if (!pair_id || !type) {
      // throw new Error('Please provide all the fields');
      return res.status(400).json({
        status: "3",
        message: "Please provide all the fields",
      });
    }

    // check user
    const user = await globalPrisma.users.count({
      where: { user_id: userId },
    });

    // user not present
    if (user == 0) {
      // throw new Error('User not found');
      return res.status(400).json({
        status: "3",
        message: "no data found",
      });
    }

    // check Currency
    const exists = await globalPrisma.favoritecurrency.count({
      where: {
        user_id: userId,
        pair_id: pair_id,
      },
    });

    if (type === "false") {
      // Currency not present
      if (exists == 0) {
        // throw new Error('Currency not present in favorite list');
        return res.status(400).json({
          status: "3",
          message: "Currency not present in favorite list",
        });
      }

      await globalPrisma.favoritecurrency.deleteMany({
        where: { pair_id: pair_id },
      });

      return res.status(200).json({
        status: "1",
        message: "removed from favorite list",
        fav: 0,
      });
    }

    // Currency present
    if (exists > 0) {
      // throw new Error('Currency already present in favorite list');
      return res.status(400).json({
        status: "3",
        message: "Currency already present in favorite list",
      });
    }

    await globalPrisma.favoritecurrency.create({
      data: {
        pair_id: pair_id,
        user_id: userId,
      },
    });
    // send fetched data to user
    return res.status(200).json({
      status: "1",
      message: "added to favourite list",
      fav: 1,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ status: "4", message: (err as Error).message });
  }
};

export const getFavorites = async (req: Request, res: Response) => {
  try {
    const { user_id }: { user_id: string } = req.body.user;

    if (!user_id) {
      return res.status(400).send({
        status: "3",
        message: "You are not authorized or user not present",
      });
    }

    const result: Array<any> = await globalPrisma.$queryRaw`
       SELECT
         fc.pair_id,
         fc.user_id,
         c.base_asset_id,
         c.quote_asset_id,
         c.quantity_decimal AS qty_decimal,
         c.price_decimal,
         c.pair_symbol,
         c.volume,
         c.change_in_price,
         c.current_price,
         c.api_id,
         c1.symbol AS base_asset_symbol,
         c2.symbol AS quote_asset_symbol,
         c1.icon AS coin_icon
       FROM
         favoritecurrency fc
       LEFT JOIN
         crypto_pair c ON fc.pair_id = c.id
       LEFT JOIN
         currencies c1 ON c.base_asset_id = c1.currency_id
       LEFT JOIN
         currencies c2 ON c.quote_asset_id = c2.currency_id
       WHERE
         fc.user_id = ${user_id};
       `;

    // Currency not present
    if (!result.length) {
      return res.status(200).json({
        status: "0",
        message: "No Data Found.",
        data: [],
      });
    };

    const data = result.map((item: any) => {
      return {
        "base_asset_id": item.base_asset_id,
        "base_asset_symbol": item.base_asset_symbol,
        "change_in_price": item.change_in_price,
        "coin_icon": "https://bitzupicons.blr1.cdn.digitaloceanspaces.com/" + item.coin_icon,
        "current_price": item.current_price,
        "pair_id": item.pair_id,
        "pair_symbol": item.pair_symbol,
        "popular": "1",
        "api_id": item.api_id,
        "price_decimal": item.price_decimal,
        "quantity_decimal": item.qty_decimal,
        "quote_asset_id": item.quote_asset_id,
        "quote_asset_symbol": item.quote_asset_symbol,
        "volume": item.volume
      }
    })

    // send fetched data to user
    res.status(200).json({
      status: "1",
      message: "Favorites fetched successfully",
      data: data
    });

  } catch (err) {
    console.error("Error in getFavorites:", err);
    res.status(500).json({ status: "0", message: "Internal server error" });
  }
};

export const marketDataUrl = async (req: Request, res: Response) => {
  try {
    const { api_id } = req.query

    let data;
    if (api_id === 'binance') {
      data = {
        exchange: defaults.binance.exchange,
        marketData_url: defaults.binance.marketData_url,
        aggTrades_url: defaults.binance.aggTrades_url,
        orderBook_url: defaults.binance.orderBook_ur,
      };
    }else if(api_id === 'bitget'){
      data = {
      exchange: defaults.bitget.exchange,
      marketData_url: defaults.bitget.marketData_url,
      aggTrades_url: defaults.bitget.aggTrades_url,
      orderBook_url: defaults.bitget.orderBook_ur,
    };
    }else{
      return res.status(400).send({
        status:'0',
        msg:'invalid api id'
      })
    }

    return res.status(200).send({
      status: '1',
      data: data
    });
  } catch (error) {
    console.error(error);
    return res.status(500).send({ message: 'Internal Server Error' });
  }
};

/*----- Check Favorites Cryptocurrency -----*/
export const checkFavorite = async (req: Request, res: Response) => {
  try {
    const { user_id: userId }: { user_id: string } = req.body.user;
    const { pair_id } = req.body;

    if (!pair_id) {
      // throw new Error('Please select currency to check favourite or not');
      return res.status(400).json({
        status: "3",
        message: "Please select currency to check favourite or not",
      });
    }

    if (!userId) {
      return res.status(400).send({
        status: "3",
        message: "You are not authorized or user not present",
      });
    }

    // field validation
    if (!pair_id) {
      // throw new Error('Please provide all the fields');
      return res.status(400).json({
        status: "3",
        message: "Please provide all the fields",
      });
    }

    // check user
    const user = await globalPrisma.users.count({
      where: { user_id: userId },
    });

    // user not present
    if (user == 0) {
      // throw new Error('User not found');
      return res.status(400).json({
        status: "3",
        message: "User not found",
      });
    }

    // check Currency
    const exists = await globalPrisma.favoritecurrency.count({
      where: {
        user_id: userId,
        pair_id: pair_id,
      },
    });

    let favCurr;

    if (exists > 0) {
      favCurr = true;
    } else {
      favCurr = false;
    }

    // send fetched data to user
    res.status(200).json({
      status: "1",
      favCurrency: favCurr,
    });
  } catch (err) {
    console.error("Error in checkFavorite:", err);
    res.status(500).json({ status: "4", message: (err as Error).message });
  }
};

export const getValidateCurrencies = async (_req: Request, res: Response) => {
  try {
    // get All Currencies list
    const allCurrencies: any = await globalPrisma.$queryRaw`
    SELECT
      cp.id as pair_id,
      cp.pair_symbol,
      cp.change_in_price,
      c1.usdtprice,
      cp.current_price,
      cp.quantity_decimal,
      cp.price_decimal,
      c1.symbol AS base_asset_symbol,
      c2.symbol AS quote_asset_symbol
    FROM
      crypto_pair cp
    INNER JOIN
      currencies c1 ON cp.base_asset_id = c1.currency_id
    INNER JOIN
      currencies c2 ON cp.quote_asset_id = c2.currency_id
  `;
    // send fetched data to user
    res.status(200).json({
      status: "1",
      data: allCurrencies,
    });
  } catch (err: any) {
    console.log(err);
    console.log('err', err)
    res.status(500).json({ status: "0", message: err.message });
  }
};

export const getStakingCoins = async (_req: Request, res: Response) => {
  try {
    // get All Currencies list
    const allCurrencies: any = await globalPrisma.$queryRaw`
    SELECT
      c.currency_id,
      c.annual_rate,
      c.min_amount,
      c.max_amount,
      c.duration,
      c1.coin as coin_name,
      c1.icon
    FROM
      staking_coins c
    JOIN
      currencies c1 ON c.currency_id = c1.currency_id
    WHERE
      c.status = 1;
  `;

    //add base url in icon url 
    allCurrencies.forEach((currency: any) => {
      currency.icon = `${defaults.ICON_URL}${currency.icon}`;
    });
    // send fetched data to user
    res.status(200).json({
      status: "1",
      data: allCurrencies,
    });
  } catch (err: any) {
    console.log(err);
    res.status(500).json({ status: "0", message: err.message });
  }
}

export const stakeCoin = async (req: Request, res: Response) => {
  try {
    const { user_id: userId }: { user_id: string } = req.body.user;
    const { currency_id, amount, duration } = req.body;

    if (!userId) {
      return res.status(400).send({
        status: "3",
        message: "You are not authorized or user not present",
      });
    }

    if (!currency_id || !amount || duration === undefined || !/^\d+$/.test(duration)) {
      return res.status(400).json({
        status: "3",
        message: "Please provide valid currency, amount, and duration as an integer",
      });
    }


    // check user
    const user = await globalPrisma.users.count({
      where: { user_id: userId },
    });

    // user not present
    if (user == 0) {
      return res.status(400).json({
        status: "3",
        message: "User not found",
      });
    }

    const Amount = new Big(amount);

    // check Currency
    const stakingCoin = await globalPrisma.staking_coins.findFirst({
      where: {
        currency_id: currency_id,
      },
    });

    if (!stakingCoin) {
      return res.status(400).json({
        status: "3",
        message: "Currency not available for staking",
      });
    }

    const minAmount = stakingCoin.min_amount;
    const maxAmount = stakingCoin.max_amount;
    const durationInDays = stakingCoin.duration;


    // Parse duration string from DB to array
    let allowedDurations: number[] = [];

    try {
      allowedDurations = JSON.parse(durationInDays);  // e.g. "[7,14,21,30]" → [7, 14, 21, 30]
    } catch (err) {
      return res.status(500).json({
        status: "0",
        message: "Duration format is invalid in the database",
      });
    }
    console.log(allowedDurations);
    const requestedDuration = Number(duration);
    if (!allowedDurations.includes(requestedDuration)) {
      return res.status(400).json({
        status: "3",
        message: "Invalid staking duration",
      });
    }

    if (Number(Amount) < Number(minAmount) || Number(Amount) > Number(maxAmount)) {
      return res.status(200).json({
        status: "0",
        message: `Amount should be between ${minAmount} and ${maxAmount}`,
      });
    }



    const userBalance = await shardPrisma.balances.findFirst({
      where: {
        user_id: userId,
        currency_id: currency_id,
      },
      select: {
        current_balance: true,
      },
    });

    const balance = userBalance?.current_balance || 0;

    const bal = new Big(balance.toString());

    if (bal.lt(Amount)) {
      return res.status(200).json({
        status: "0",
        message: "Insufficient balance",
      });
    }

    // debit user balance
    await shardPrisma.balances.update({
      where: {
        user_id_currency_id: {
          user_id: userId,
          currency_id: currency_id,
        },
      },
      data: {
        current_balance: {
          decrement: Amount.toString(),
        },
        main_balance: {
          decrement: Amount.toString(),
        }
      },
    });

    // Add staking record
    const storeId = await globalPrisma.staking_rewards.create({
      data: {
        user_id: userId,
        currency_id: currency_id,
        amount: Amount.toString(),
        earnings: 0,
        total_amount: Amount.toString(),
        duration: parseInt(duration),
        days_left: parseInt(duration),
        staking_timeout: new Date(Date.now() + duration * 24 * 60 * 60 * 1000), // duration in days
        status: 1, // 1 for active staking
      },
    });
    const { id: stakingId } = storeId;

    await shardPrisma.users_transactions.create({
      data: {
        user_id: userId,
        coin_id: currency_id,
        amount: amount,
        opening: bal.toString(),
        closing: bal.minus(Amount).toString(),
        order_id: (stakingId).toString(),
        type: "Dr",
        remarks: "Stake",
        description: `Staked ${amount} of ${currency_id} for ${duration} days`,
      },
    })

    return res.status(200).json({
      status: "1",
      message: "Staking successful",
    });
  } catch (err) {
    console.error("Error in stakeCoin:", err);
    res.status(500).json({ status: "4", message: (err as Error).message });
  }
}

//cancel staking
export const cancelStaking = async (req: Request, res: Response) => {
  try {
    const { user_id: userId }: { user_id: string } = req.body.user;
    const { staking_id } = req.body;

    if (!userId) {
      return res.status(400).send({
        status: "3",
        message: "You are not authorized or user not present",
      });
    }

    const stakingId = parseInt(staking_id);

    // field validation
    if (!stakingId) {
      return res.status(400).json({
        status: "3",
        message: "Please provide all the fields",
      });
    }

    // check user
    const user = await globalPrisma.users.count({
      where: { user_id: userId },
    });

    // user not present
    if (user == 0) {
      return res.status(400).json({
        status: "3",
        message: "User not found",
      });
    }

    // check staking record
    const stakingRecord = await globalPrisma.staking_rewards.findFirst({
      where: {
        id: stakingId,
        user_id: userId,
        status: 1, // active staking
      },
    });

    if (!stakingRecord) {
      return res.status(400).json({
        status: "3",
        message: "Staking record not found or already cancelled",
      });
    }

    // credit user balance
    await shardPrisma.balances.update({
      where: {
        user_id_currency_id: {
          user_id: userId,
          currency_id: stakingRecord.currency_id,
        },
      },
      data: {
        current_balance: {
          increment: stakingRecord.total_amount,
        },
        main_balance: {
          increment: stakingRecord.total_amount,
        }
      },
    });

    // update staking record status to cancelled
    await globalPrisma.staking_rewards.update({
      where: { id: staking_id },
      data: { status: 0 }, // 0 for cancelled
    });

    return res.status(200).json({
      status: "1",
      message: "Staking cancelled successfully",
    });
  } catch (err) {
    console.error("Error in cancelStaking:", err);
    res.status(500).json({ status: "4", message: (err as Error).message });
  }
};

export const getUserStaking = async (req: Request, res: Response) => {
  try {
    const { user_id: userId }: { user_id: string } = req.body.user;

    if (!userId) {
      return res.status(400).send({
        status: "3",
        message: "You are not authorized or user not present",
      });
    }

    // get user staking data
    const stakingData: any = await globalPrisma.$queryRaw`
      SELECT
      sr.*,
      c.coin,
      c.symbol,
      c.icon
      FROM 
      staking_rewards sr
      JOIN
      currencies c ON sr.currency_id = c.currency_id
      WHERE
      sr.user_id = ${userId} order by sr.id DESC;
    `;

    stakingData.forEach((currency: any) => {
      currency.icon = `${defaults.ICON_URL}${currency.icon}`;
    });


    return res.status(200).json({
      status: "1",
      data: stakingData,
    });
  } catch (err) {
    console.error("Error in getUserStaking:", err);
    res.status(500).json({ status: "4", message: (err as Error).message });
  }
}


