//remove all teh variables which are not used

import { Request, Response } from "express";
import { globalPrisma, shardPrisma } from "../config/prisma.client";
import config from "../config/defaults";
import { sendNotification } from "../utility/utility.functions";
import { sendOTPEmail } from "../utility/mail.function";
// const prisma = new PrismaClient();
const iconUrl = config.ICON_URL;


// Top-level module scope (keeps memory for lifetime of server)
const processedTxHashes = new Set<string>();

// webhook for deposit
export const depositWebhook = async (req: Request, res: Response) => {
  try {
    const { chain_name, address, amount, contract_address, tx_hash, memo } = req.body;

    if (contract_address === undefined) {
      return res.status(config.HTTP_SUCCESS).send({
        status_code: config.HTTP_SUCCESS,
        status: 0,
        message: 'Contract address is required',
      });
    }
    // Validate required parameters
    if (!chain_name || !address || !amount || !tx_hash) {
      return res.status(config.HTTP_SUCCESS).send({
        status_code: config.HTTP_SUCCESS,
        status: 0,
        message: 'Missing required parameters',
      });
    }

    // Validate data types
    if (
      typeof chain_name !== 'string' ||
      typeof address !== 'string' ||
      typeof contract_address !== 'string' ||
      typeof tx_hash !== 'string' ||
      (memo && typeof memo !== 'string')
    ) {
      return res.status(config.HTTP_SUCCESS).send({
        status_code: config.HTTP_SUCCESS,
        status: 0,
        message: 'Invalid parameter types',
      });
    }
    if (processedTxHashes.has(tx_hash)) {
      return res.status(200).json({ status: 0, message: 'Duplicate transaction (in-memory cache)' });
    }
    // Add tx_hash to Set early to avoid race conditions
    processedTxHashes.add(tx_hash);

    const parsedAmount = amount;
    if (parsedAmount <= 0) {
      return res.status(config.HTTP_SUCCESS).send({
        status_code: config.HTTP_SUCCESS,
        status: 0,
        message: 'Invalid amount',
      });
    }

    // Check if currency exists for the given chain & contract
    const currencyID: any = await globalPrisma.$queryRaw`
      SELECT cn.currency_id, c.chain_id, c.min_dep
      FROM currency_network cn
      JOIN chains c ON cn.network_id = c.chain_id
      WHERE c.deposit_chain_name =${chain_name} AND cn.contract_address = ${contract_address}
      `;

    if (!currencyID || currencyID.length === 0) {
      return res.status(config.HTTP_SUCCESS).send({
        status_code: config.HTTP_SUCCESS,
        status: 0,
        message: 'Currency not found for the provided chain and contract',
      });
    }

    if (Number(parsedAmount) < Number(currencyID[0].min_dep)) {
      return res.status(config.HTTP_SUCCESS).send({
        status_code: config.HTTP_SUCCESS,
        status: 0,
        message: `Minimum deposit amount is ${currencyID[0].min_dep}`,
      });
    }


    const currency_id = currencyID[0].currency_id;

    // Optional: prevent duplicate tx_hash (idempotency)
    const existingTx = await shardPrisma.deposit_history.findFirst({
      where: { transaction_id: tx_hash },
    });

    if (existingTx) {
      return res.status(config.HTTP_SUCCESS).send({
        status_code: config.HTTP_SUCCESS,
        status: 0,
        message: 'Duplicate transaction hash',
      });
    }

    //get user_id from address and currency_id
    const user = await shardPrisma.user_wallet.findFirst({
      where: {
        address: address
      },
    });
    if (!user) {
      return res.status(config.HTTP_SUCCESS).send({
        status_code: config.HTTP_SUCCESS,
        status: 0,
        message: 'User not found for the provided address and currency',
      });
    }
    const user_id = user.user_id;



    await shardPrisma.$queryRaw`INSERT INTO balances (user_id, currency_id, main_balance, current_balance)
    VALUES (${user_id}, ${currency_id}, ${parsedAmount}, ${parsedAmount})ON DUPLICATE KEY UPDATE 
    main_balance = main_balance + VALUES(main_balance),
    current_balance = current_balance + VALUES(current_balance);`

    const existingDeposits = await shardPrisma.deposit_history.count({
      where: { user_id: user_id },
    });

    console.log('Existing deposits count:', existingDeposits);

    const isFirstDeposit = existingDeposits === 0;
    let depositAmount = 0; // Initialize depositAmount

    if (isFirstDeposit) {
      const deposit = Number(parsedAmount); // Convert to number safely
      let bonusAmount = 0;
      let usdtValue = 0
      if (currency_id == "USDT7B6D0D") {
        usdtValue = 1;
      } else {
        const getUsdtPrice: any = await globalPrisma.$queryRaw`
      SELECT current_price FROM crypto_pair WHERE quote_asset_id = 'USDT7B6D0D' AND base_asset_id=${currency_id} LIMIT 1;
      `;

        if (getUsdtPrice && getUsdtPrice.length > 0) {
          usdtValue = getUsdtPrice[0].current_price;
          console.log('getUsdtPrice', usdtValue)
        }
      }

      depositAmount = deposit * usdtValue; // Convert to USDT value

      console.log('Deposit amount in USDT:', depositAmount);

      if (depositAmount >= 2500) {
        console.log('Bonus 100 usdt')
        bonusAmount = 100;
      } else if (depositAmount >= 1000) {
        console.log('Bonus 50 usdt')
        bonusAmount = 50;
      } else if (depositAmount >= 500) {
        console.log('Bonus 25 usdt')
        bonusAmount = 25;
      }

      if (bonusAmount > 0) {
        const bonusValidityDays = 30;
        const now = new Date();

        // Fetch existing bonus record
        const userBonus = await globalPrisma.user_bonus.findUnique({
          where: { user_id: user_id },
        });

        let bonusAmountToAdd = bonusAmount; // from deposit campaign logic
        let newValidTill: Date;

        if (userBonus) {
          const currentValidTill = userBonus.valid_till ? new Date(userBonus.valid_till) : null;

          if (currentValidTill && currentValidTill > now) {
            // If current valid_till is in the future → extend from current valid_till
            newValidTill = new Date(currentValidTill);
            newValidTill.setDate(currentValidTill.getDate() + bonusValidityDays);
          } else {
            // If no valid_till or it's in the past → start from today
            newValidTill = new Date(now);
            newValidTill.setDate(now.getDate() + bonusValidityDays);
          }

          // Update existing record
          console.log('updating user bonus record')
          await globalPrisma.user_bonus.update({
            where: { user_id: user_id },
            data: {
              bonus_amount: { increment: bonusAmountToAdd },
              valid_till: newValidTill,
              validity: Math.ceil((newValidTill.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)),
            },
          });
        } else {
          // No existing bonus record — create new
          newValidTill = new Date(now);
          newValidTill.setDate(now.getDate() + bonusValidityDays);


          console.log('creating user bonus record')
          await globalPrisma.user_bonus.create({
            data: {
              user_id: user_id,
              bonus_amount: bonusAmountToAdd,
              valid_till: newValidTill,
              validity: bonusValidityDays,
            },
          });
        }
      }
    }


    // Insert deposit history
    await shardPrisma.deposit_history.create({
      data: {
        user_id: user_id,
        transaction_id: tx_hash,
        amount: parsedAmount.toString(),
        final_amount: depositAmount.toString(),
        status: 'SUCCESS',
        date: new Date(),
        coin_id: currency_id,
        memo: memo || '',
        address: address,
        chain_id: currencyID[0].chain_id, // Assuming chain_id is available in the query result
      },
    });
    const fcm_token: any = await globalPrisma.users.findFirst({
      select: {
        fcm_token: true,
        email: true,
        anti_phishing_code: true
      },
      where: {
        user_id: user_id
      }
    })

    const coinName = await globalPrisma.currencies.findFirst({
      select: {
        coin: true
      },
      where: {
        currency_id: currency_id
      }
    })
    const coin_name = coinName?.coin

    await sendNotification(fcm_token?.fcm_token, `${coin_name} Deposit Successfull.`, `You have successfully deposited ${parsedAmount} ${coin_name}. `)

    await sendOTPEmail(fcm_token?.email, `${coin_name} Deposit Successfull.`, `You have successfully deposited ${parsedAmount} ${coin_name}. `, fcm_token?.anti_phishing_code);

    return res.status(config.HTTP_SUCCESS).send({
      status_code: config.HTTP_SUCCESS,
      status: 1,
      message: 'Deposit webhook executed successfully',
    });

  } catch (error) {
    console.error('Deposit webhook error:', error);
    return res.status(500).send({
      status_code: 500,
      status: 0,
      message: 'Internal server error',
    });
  }
};

export const depositHistory = async (req: Request, res: Response) => {
  try {
    const { user_id } = req.body.user;
    const { currency_id } = req.query;
    if (!user_id) {
      return res.status(config.HTTP_SUCCESS).send({
        status_code: config.HTTP_SUCCESS,
        status: 0,
        message: 'User not found',
      });
    }

    if (currency_id !== undefined && currency_id !== null && currency_id !== "") {

      if (!/^[a-zA-Z0-9]{10}$/.test(currency_id as string)) {
        console.log('pair_id is not valid', currency_id)
        return res.status(200).json({
          status: "0",
          message: "Invalid currency id.",
        });
      }

  const depositHistory: any = await globalPrisma.$queryRaw`
  SELECT w.*, c.symbol, n.chain_name as network_name,c.icon, n.id, n.netw_fee as network_fee, n.explorer_url 
  FROM deposit_history w 
  JOIN currencies c ON w.coin_id = c.currency_id 
  JOIN chains n ON w.chain_id = n.chain_id
  WHERE w.user_id = ${user_id} and w.currency_id = ${currency_id}
  ORDER BY w.date DESC;
`;

      // console.log(depositHistory)

      if (depositHistory.length === 0) {
        return res.status(config.HTTP_SUCCESS).send({
          status_code: config.HTTP_SUCCESS,
          status: 0,
          message: 'No deposit history found',
        });
      }

      // Append full explorer URL to each item
      const enrichedHistory = depositHistory.map((item: any) => ({
        ...item,
        explorer_link: item.explorer_url + item.transaction_id,
        icon_url: `${iconUrl}${item.icon}`, // Assuming icon is a relative path
      }));

      console.log('Enriched deposit history:', enrichedHistory);

      return res.status(config.HTTP_SUCCESS).send({
        status_code: config.HTTP_SUCCESS,
        status: 1,
        message: 'Deposit history fetched successfully',
        data: enrichedHistory,
      });
    }

    const depositHistory: any = await globalPrisma.$queryRaw`
  SELECT w.*, c.symbol, n.chain_name as network_name,c.icon, n.id, n.netw_fee as network_fee, n.explorer_url 
  FROM deposit_history w 
  JOIN currencies c ON w.coin_id = c.currency_id 
  JOIN chains n ON w.chain_id = n.chain_id
  WHERE w.user_id = ${user_id}
  ORDER BY w.date DESC;
`;

    // console.log(depositHistory)

    if (depositHistory.length === 0) {
      return res.status(config.HTTP_SUCCESS).send({
        status_code: config.HTTP_SUCCESS,
        status: 0,
        message: 'No deposit history found',
      });
    }

    // Append full explorer URL to each item
    const enrichedHistory = depositHistory.map((item: any) => ({
      ...item,
      explorer_link: item.explorer_url + item.transaction_id,
      icon_url: `${iconUrl}${item.icon}`, // Assuming icon is a relative path
    }));

    console.log('Enriched deposit history:', enrichedHistory);

    return res.status(config.HTTP_SUCCESS).send({
      status_code: config.HTTP_SUCCESS,
      status: 1,
      message: 'Deposit history fetched successfully',
      data: enrichedHistory,
    });
  } catch (error) {
    console.error("Error fetching deposit history:", (error as Error).message);
    return res.status(config.HTTP_SERVER_ERROR).send({
      status_code: config.HTTP_SERVER_ERROR,
      status: 0,
      message: 'Unable to fetch deposit history',
    });
  }
};

