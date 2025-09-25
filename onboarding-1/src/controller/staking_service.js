const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
dotenv.config();
const cron = require('node-cron');
const Big = require('big.js');


const dbConfig = {
  host: process.env.host,
  database: process.env.database,
  user: process.env.user,
  password: process.env.password,
  connectTimeout: 20000,
};

async function updateStakingReward() {
  const connection = await mysql.createConnection(dbConfig);

  try {
    console.log("Running staking reward update...");

    const [rewards] = await connection.execute(`
      SELECT sr.*, sc.annual_rate
      FROM staking_rewards sr
      JOIN staking_coins sc ON sr.currency_id = sc.currency_id
      WHERE sr.status = 1 AND sr.days_left > 0
    `);

    const now = new Date();

    for (const reward of rewards) {
      const { id, amount, earnings, total_amount, days_left, annual_rate, user_id, currency_id } = reward;

      const bigAmount = Big(amount);
      const bigRate = Big(annual_rate).div(100);
      const annualInterest = bigAmount.times(bigRate);
      const dailyEarning = annualInterest.div(365);
      const truncatedDaily = dailyEarning.round(8, 0); // Truncate to 8 decimal places

      const newEarnings = Big(earnings).plus(truncatedDaily);
      const newTotal = Big(total_amount).plus(truncatedDaily)
      const newDaysLeft = days_left - 1;
      const newStatus = newDaysLeft === 0 ? 0 : 1;

      await connection.beginTransaction();

      await connection.execute(`
        UPDATE staking_rewards
          SET 
            earnings = ?, 
            total_amount = ?, 
            days_left = ?, 
            status = ?, 
            update_timestamp = ?
          WHERE id = ?
        `, [newEarnings.round(8, 1).toString(), newTotal.round(8, 1).toString(), newDaysLeft, newStatus, now, id]);

      if (newDaysLeft === 0) {
        const [bal] = await connection.execute(`
        SELECT current_balance FROM balances WHERE user_id = ? AND currency_id = ?    
        `, [user_id, currency_id]);
        console.log("Balance:", bal[0].current_balance);
        const balance = Big(bal[0].current_balance)
        await connection.execute(`
      UPDATE balances
      SET 
        main_balance = main_balance + ?,
        current_balance = current_balance + ?
      WHERE user_id = ? AND currency_id = ?
    `, [newTotal.toString(), newTotal.toString(), user_id, currency_id]);

      await connection.execute(`
          INSERT INTO users_transactions (
            user_id,
            coin_id,
            amount,
            opening,
            closing,
            order_id,
            type,
            remarks,
            description
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [
          user_id,
          currency_id,
          amount,
          balance.toString(),
          Big(balance).plus(newTotal).toString(),
          id.toString(),
          "Cr",
          "Stake",
          `Staked ${balance} of ${currency_id}`
        ]);

      }

      await connection.commit();
    }

    console.log(`Updated ${rewards.length} staking reward(s).`);
  } catch (error) {
    console.error('Error updating staking rewards:', error);
    await connection.rollback(); // Rollback in case of failure
  } finally {
    connection.end();
  }
}

// Run daily at 2 AM
console.log('Running daily staking reward update...');
cron.schedule('0 0 * * *', () => {
  updateStakingReward();
});
