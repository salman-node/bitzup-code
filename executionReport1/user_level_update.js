const mysql = require('mysql2/promise');
const { config } = require('./config/config');
const dotenv = require('dotenv');
const cron = require('node-cron');

dotenv.config(); // Load .env variables

const dbConfig = {
  host: process.env.host || config.host,
  database: process.env.database || config.database,
  user: process.env.user || config.user,
  password: process.env.password || config.password,
  connectTimeout: 20000,
};

async function updateUserVipLevels() {
  const connection = await mysql.createConnection(dbConfig);

  try {
    // 1. Get all user volumes
    const [users] = await connection.execute(`
      SELECT * FROM user_trade_volume
    `);

    // 2. Get all vip levels
    const [vipLevels] = await connection.execute(`
      SELECT * FROM vip_levels ORDER BY vip_level ASC
    `);

    for (const user of users) {
      const userVolume = parseFloat(user.volume);
      const userId = user.user_id;
      const lastUpdated = new Date(user.timestamp);
      const now = new Date();

      const [rows] = await connection.execute(
      `SELECT estimate_holdings_usd FROM user WHERE user_id = ?`,
      [userId]
    );


    const userUsdHoldingsValue = rows.length > 0
      ? parseFloat(rows[0].estimate_holdings_usd) || 0
      : 0;

      const daysPassed = (now - lastUpdated) / (1000 * 60 * 60 * 24); // in days

      if (daysPassed >= 30) {
        // Reset volume and timestamp after 30 days
        await connection.execute(
          `UPDATE user_trade_volume SET volume = 0, timestamp = NOW() WHERE user_id = ?`,
          [userId]
        );
        console.log(`Reset volume for user ${userId} (last updated ${daysPassed.toFixed(1)} days ago)`);
        continue; // Skip VIP update for now since volume is now 0
      }
        // 3. Match by volume
        const matchedByVolume = vipLevels.find(level => {
          const minVol = parseFloat(level.asset_volume_min);
          const maxVol = level.asset_volume_max !== null ? parseFloat(level.asset_volume_max) : Infinity;
          return userVolume >= minVol && userVolume < maxVol;
        });

        // 4. Match by holdings
        const matchedByHoldings = vipLevels.find(level => {
          const minHold = parseFloat(level.asset_holding_min);
          const maxHold = level.asset_holding_max !== null ? parseFloat(level.asset_holding_max) : Infinity;
          return userUsdHoldingsValue >= minHold && userUsdHoldingsValue < maxHold;
        });
        
        // 5. Determine best (highest) VIP level
        let vipLevel = null;

        if (matchedByVolume && matchedByHoldings) {
          vipLevel = Math.max(
            parseInt(matchedByVolume.vip_level),
            parseInt(matchedByHoldings.vip_level)
          );
        } else if (matchedByVolume) {
          vipLevel = parseInt(matchedByVolume.vip_level);
        } else if (matchedByHoldings) {
          vipLevel = parseInt(matchedByHoldings.vip_level);
        }

        // 6. Update if match found
        if (vipLevel !== null) {
          await connection.execute(
            `UPDATE user SET vip_level = ? WHERE user_id = ?`,
            [vipLevel, userId]
          );
          console.log(`Updated user ${userId} to VIP level ${vipLevel}`);
        }
            }

            console.log('VIP level updates completed.');
          } catch (error) {
            console.error('Error updating VIP levels:', error);
          } finally {
            await connection.end();
          }
}


// Schedule the task to run every 24 hours at 2 AM
cron.schedule('0 2 * * *', () => {
  updateUserVipLevels();
});
