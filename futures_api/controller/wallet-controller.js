import { client } from "../utils/utils.js";
import pool from "../connection/dbConnection.js";
import { v4 as uuidv4 } from 'uuid';
import { subClient } from "../utils/utils.js";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
    path: path.resolve(__dirname, "../.env")
});

export const getBalance = async (req, resp) => {
    const { coin } = req.body;
    const { user_id } = req.user;

    const modifiedCoin = coin?.toUpperCase();

    try {
        const rows = await pool.query(`Select api_key,api_secret from futures_sub_acc where user_id = ? AND status = 'Active'`, [user_id]);

        if (rows.length === 0) {
            return resp.status(200).json({ status: "0", message: "Account freezed or not found" });
        }

        const client = await subClient(rows[0].api_key, rows[0].api_secret);

        const response = await client.getWalletBalance({
            accountType: 'UNIFIED',
            ...(modifiedCoin !== 'ALL' && { coin: modifiedCoin }),
        });

        if (response.retCode === 0) {
            const walletData = response.result?.list?.[0];

            const summary = {
                totalUsdBalance: walletData?.totalEquity,
                coins: walletData.coin.map(c => ({
                    coin: c.coin,
                    walletBalance: Number(c.walletBalance),
                    availableBalance: c.walletBalance - c.totalPositionIM - c.totalOrderIM
                })),
                totalMarginBalance: walletData?.totalMarginBalance,
                totalAvailableBalance: walletData?.totalAvailableBalance,
                totalWalletBalance: walletData?.totalWalletBalance
            };

            return resp.status(200).json({
                status: "1",
                data: summary,
            })
        } else {
            return resp.status(200).json({ status: "0", message: response.retMsg });
        }
    } catch (error) {
        console.error('Error fetching wallet balance:', error);
        return resp.status(500).json({
            status: "3",
            message: "An unexpected error occurred.",
        });
    }
};

// await connection.execute(`
//     INSERT INTO users_transactions (
//       user_id,
//       coin_id,
//       amount,
//       opening,
//       closing,
//       order_id,
//       type,
//       remarks,
//       description
//     ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
//   `, [
//     user_id,
//     currency_id,
//     amount,
//     balance.toString(),
//     Big(balance).plus(newTotal).toString(),
//     id.toString(),
//     "Cr",
//     "Stake",
//     `Staked ${balance} of ${currency_id}`
//   ]);

// }

export const depositToSubAcc = async (req, res) => {
    const { coin, amount } = req.body;
    const { user_id } = req.user;

    const transfer_id = uuidv4();

    const queryFetch = `Select account_id from futures_sub_acc where user_id = ? AND status = 'Active'`;
    const rows = await pool.query(queryFetch, [user_id]);

    if (rows.length === 0) {
        return res.status(200).json({ status: "0", message: "Account freezed or not found" });
    }

    const balanceCheckQuery = `SELECT current_balance FROM balances WHERE user_id = ? AND currency_id = ? ORDER BY id DESC LIMIT 1`;
    const balanceRows = await pool.query(balanceCheckQuery, [user_id, 'USDT7B6D0D']);

    if (balanceRows.length === 0 || balanceRows[0].current_balance < amount) {
        return res.status(200).json({ status: "0", message: "Insufficient balance in account" });
    }

    try {
        const response = await client.createUniversalTransfer({
            transferId: transfer_id,
            coin: coin,
            amount: amount,
            fromMemberId: process.env.MASTER_UID,
            toMemberId: rows[0].account_id,
            fromAccountType: "UNIFIED",
            toAccountType: "UNIFIED",
        });

        if (response.retCode !== 0) {
            return res.status(200).json({ status: "0", message: response.retMsg });
        }

        const status = response.result.status

        if (status === 'SUCCESS') {
            const updateBalanceQuery = `
                UPDATE balances 
                SET current_balance = current_balance - ?, 
                    main_balance = main_balance - ? 
                WHERE user_id = ? AND currency_id = ?
            `;

            await pool.query(updateBalanceQuery, [amount, amount, user_id, 'USDT7B6D0D']);
        }

        const query = `
            INSERT INTO futures_deposit_withdrawl
                (transfer_id, coin, amount, from_member_id, to_member_id, type, status)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `;
        await pool.query(query, [transfer_id, coin, amount, process.env.MASTER_UID, rows[0].account_id, 'DEPOSIT', status]);

        return res.status(200).json({
            status: "1",
            message: "Deposit to account successful.",
            data: {
                transferId: response.result.transferId,
                status: response.result.status
            },
        });
    } catch (error) {
        console.error('Error depositing to sub-account:', error);
        return res.status(500).json({
            status: "3",
            message: "An unexpected error occurred.",
        });
    }
};

export const withdrawFromSubAcc = async (req, res) => {
    const { coin, amount } = req.body;
    const { user_id } = req.user;

    const transfer_id = uuidv4();

    const queryFetch = `Select account_id from futures_sub_acc where user_id = ? AND status = 'Active'`;
    const rows = await pool.query(queryFetch, [user_id]);

    if (rows.length === 0) {
        return res.status(200).json({ status: "0", message: "Account freezed or not found" });
    }

    try {
        const response = await client.createUniversalTransfer({
            transferId: transfer_id,
            coin: coin,
            amount: amount,
            fromMemberId: rows[0].account_id,
            toMemberId: process.env.MASTER_UID,
            fromAccountType: "UNIFIED",
            toAccountType: "UNIFIED",
        });

        if (response.retCode !== 0) {
            return res.status(200).json({ status: "0", message: response.retMsg });
        }

        const status = response.result.status

        if (status === 'SUCCESS') {
            const updateBalanceQuery = `
                UPDATE balances 
                SET current_balance = current_balance + ?, 
                    main_balance = main_balance + ? 
                WHERE user_id = ? AND currency_id = ?
            `;

            await pool.query(updateBalanceQuery, [amount, amount, user_id, 'USDT7B6D0D']);
        }

        const query = `
            INSERT INTO futures_deposit_withdrawl
                (transfer_id, coin, amount, from_member_id, to_member_id, type, status)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `;
        await pool.query(query, [transfer_id, coin, amount, rows[0].account_id, process.env.MASTER_UID, 'WITHDRAW', status]);

        return res.status(200).json({
            status: "1",
            message: "Withdraw to account successful.",
            data: {
                transferId: response.result.transferId,
                status: response.result.status
            },
        });
    } catch (error) {
        console.error('Error Withdraw to sub-account:', error);
        return res.status(500).json({
            status: "3",
            message: "An unexpected error occurred.",
        });
    }
};