const axios = require("axios");
const { Pool } = require("pg");

require('dotenv').config();

console.log({
  host: process.env.pghost,
  user: process.env.pguser,
  password: process.env.pgpassword,
  database: process.env.pgdatabaseglobal,
  port: 5432,
  max: 10, // same as connectionLimit
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 20000
})

// PostgreSQL connection pool
const pool = new Pool({
  host: process.env.pghost,
  user: process.env.pguser,
  password: process.env.pgpassword,
  database: process.env.pgdatabaseglobal,
  port: 5432,
  max: 10, // same as connectionLimit
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 20000
});

function safeNumber(value) {
  const num = parseFloat(value);
  return Number.isFinite(num) ? num : 0;
}

function escapeSymbol(symbol) {
  return symbol.replace(/'/g, "''"); // Prevent SQL injection
}

async function updateExchangePrices(apiId, apiUrl, transformFn) {
  try {
    const res = await axios.get(apiUrl, { timeout: 5000 });
    const data = transformFn(res.data);

    if (apiId === "bitget") {
      const logSymbols = ["DAIUSDT", "USDEUSDT", "RLUSDUSD", "FTNUSDT", "TUSDUSDT", "DEUSDUSDT"];
      data.forEach(({ symbol, change }) => {
        if (logSymbols.includes(symbol.toUpperCase())) {
          console.log(`[Bitget] ${symbol} change_in_price:`, change);
        }
      });
    }

    if (!Array.isArray(data) || data.length === 0) {
      console.warn(`⚠ No data for ${apiId}`);
      return;
    }

    const priceCase = [];
    const volCase = [];
    const changeCase = [];
    const whereList = [];

    for (const { symbol, price, volume, change } of data) {
      const escSymbol = escapeSymbol(symbol);
      priceCase.push(`WHEN '${escSymbol}' THEN ${safeNumber(price)}`);
      volCase.push(`WHEN '${escSymbol}' THEN ${safeNumber(volume)}`);
      changeCase.push(`WHEN '${escSymbol}' THEN ${safeNumber(change)}`);
      whereList.push(`'${escSymbol}'`);
    }

    const query = `
      UPDATE crypto_pair
      SET
        current_price = CASE pair_symbol ${priceCase.join(" ")} END,
        volume = CASE pair_symbol ${volCase.join(" ")} END,
        change_in_price = CASE pair_symbol ${changeCase.join(" ")} END
      WHERE api_id = $1 AND pair_symbol IN (${whereList.join(",")})
    `;

    await pool.query(query, [apiId]);
    console.log(`✅ ${apiId} prices updated (${data.length} pairs)`);
  } catch (err) {
    console.error(`❌ Error updating ${apiId} prices:`, err.message);
  }
}

async function updatePrices() {
  await Promise.all([
    updateExchangePrices(
      "binance",
      "https://api.binance.com/api/v3/ticker/24hr",
      (raw) =>
        raw.map((t) => ({
          symbol: t.symbol,
          price: t.lastPrice,
          volume: t.quoteVolume,
          change: t.priceChangePercent
        }))
    ),
    updateExchangePrices(
      "bitget",
      "https://api.bitget.com/api/spot/v1/market/tickers",
      (raw) =>
        (raw?.data || []).map((t) => ({
          symbol: t.symbol,
          price: t.close,
          volume: t.quoteVol,
          change: t.change
        }))
    )
  ]);
}

// Run every 5s
setInterval(updatePrices, 5000);
updatePrices();




// const axios = require("axios");
// const mysql = require("mysql2/promise");

// const pool = mysql.createPool({
//   host: '10.236.2.140',
//   user: 'bitzup_crypto_user',
//   password: 'shjghy167827HJG8H9Pr',
//   database: 'bitzup_crypto_db',
//   connectionLimit: 10
// });

// function safeNumber(value) {
//   const num = parseFloat(value);
//   return isNaN(num) ? 0 : num;
// }

// async function updatePrices() {
//   try {
//     // ----------------
//     // 1. Binance Update
//     // ----------------
//     const binanceRes = await axios.get("https://api.binance.com/api/v3/ticker/24hr");
//     const binanceData = binanceRes.data;

//     if (Array.isArray(binanceData) && binanceData.length) {
//       const priceCase = [];
//       const volCase = [];
//       const changeCase = [];
//       const whereList = [];

//       for (const t of binanceData) {
//         priceCase.push(`WHEN '${t.symbol}' THEN ${safeNumber(t.lastPrice)}`);
//         volCase.push(`WHEN '${t.symbol}' THEN ${safeNumber(t.volume)}`);
//         changeCase.push(`WHEN '${t.symbol}' THEN ${safeNumber(t.priceChangePercent)}`);
//         whereList.push(`'${t.symbol}'`);
//       }

//       const binanceQuery = `
//         UPDATE crypto_pair
//         SET
//           current_price = CASE pair_symbol ${priceCase.join(" ")} END,
//           volume = CASE pair_symbol ${volCase.join(" ")} END,
//           change_in_price = CASE pair_symbol ${changeCase.join(" ")} END
//         WHERE api_id = 'binance' AND pair_symbol IN (${whereList.join(",")})
//       `;

//       await pool.query(binanceQuery);
//       console.log(`✅ Binance prices updated (${binanceData.length} pairs)`);
//     }

//     // ----------------
//     // 2. Bitget Update
//     // ----------------
//     const bitgetRes = await axios.get("https://api.bitget.com/api/spot/v1/market/tickers");
//     const bitgetData = bitgetRes.data?.data || [];
//     //  console.log("Bitget Data:", bitgetData);
//     if (Array.isArray(bitgetData) && bitgetData.length) {
//       const priceCase = [];
//       const volCase = [];
//       const changeCase = [];
//       const whereList = [];

//       for (const t of bitgetData) {
//         priceCase.push(`WHEN '${t.symbol}' THEN ${safeNumber(t.close)}`);
//         volCase.push(`WHEN '${t.symbol}' THEN ${safeNumber(t.baseVol)}`);
//         changeCase.push(`WHEN '${t.symbol}' THEN ${safeNumber(t.change)}`);
//         whereList.push(`'${t.symbol}'`);
//       }

//       const bitgetQuery = `
//         UPDATE crypto_pair
//         SET
//           current_price = CASE pair_symbol ${priceCase.join(" ")} END,
//           volume = CASE pair_symbol ${volCase.join(" ")} END,
//           change_in_price = CASE pair_symbol ${changeCase.join(" ")} END
//         WHERE api_id = 'bitget' AND pair_symbol IN (${whereList.join(",")})
//       `;

//       await pool.query(bitgetQuery);
//       console.log(`✅ Bitget prices updated (${bitgetData.length} pairs)`);
//     }

//   } catch (err) {
//     console.error("❌ Error updating prices:", err.message);
//   }
// }

// // Run every 5 seconds
// setInterval(updatePrices, 5000);
// updatePrices();






// // const axios = require('axios');
// // const mysql = require('mysql');
// // const cron = require('node-cron');

// // // Database connection setup
// // const db = mysql.createConnection({
// //     host: 'localhost',
// //     user: 'root',
// //     password: 'root',
// //     database: 'crypto_authdb_bkp'
// // });


// // // Function to fetch active trading pairs and their prices
// // async function fetchAndUpdatePrices() {
// //     try {
// //         const tradingPairs =[
// //             'BTCUSDT', 'SOLUSDT', 'ETHUSDT', 'BNBUSDT', 'XRPUSDT', 
// //             'ADAUSDT', 'AVAXUSDT', 'LTCUSDT', 
// //             'DOTUSDT'
// //         ];

// //         for (const pair of tradingPairs) {
// //             const priceResponse = await axios.get(`https://api.binance.com/api/v3/ticker/24hr?symbol=${pair}`);
// //             const price = priceResponse.data.lastPrice; // Current price
// //             const priceChangePercent = priceResponse.data.priceChangePercent; // Change in price percentage

// //             // Update the price and price change in the database
// //             db.query(
// //                 'UPDATE crypto_pair SET current_price = ?, change_in_price = ? WHERE pair_symbol = ? and popular = 1',
// //                 [price, priceChangePercent, pair],
// //                 (error, results) => {
// //                     if (error) {
// //                         console.error(`Error updating price for ${pair}:`, error);
// //                     }  else {
// //                         console.log(`Updated price for ${pair}: ${price} Change Percent: ${priceChangePercent}%`);
// //                     }
// //                 }
// //             );
// //         }
// //     } catch (error) {
// //         console.error('Error fetching trading pairs or prices:', error);
// //     }
// // }

// // // Set a cron job to fetch and update prices every 5 seconds
// // cron.schedule('*/5 * * * * *', fetchAndUpdatePrices);
// // // fetchAndUpdatePrices();

// // // Connect to the database
// // db.connect(err => {
// //     if (err) {
// //         console.error('Database connection failed:', err);
// //     } else {
// //         console.log('Connected to the database.');
// //     }
// // });


// // ####################### For all pairs #############################???

// const axios = require('axios');
// const mysql = require('mysql');
// const cron = require('node-cron');

// // Database connection pool setup
// const pool = mysql.createPool({
//     connectionLimit: 10,
//     host: 'localhost',
//     user: 'root',
//     password: 'root',
//     database: 'crypto_authdb_bkp'
// });

// async function fetchAndUpdatePrices() {
//     try {
//         // Fetch trading pairs
//         pool.query('SELECT pair_symbol FROM crypto_pair WHERE status = "ONE"', (error, results) => {
//             if (error) {
//                 console.error('Error fetching pairs from database:', error);
//                 return;
//             }

//             const tradingPairs = results.map(row => row.pair_symbol);

//             // Fetch currency symbols like BTC, ETH
//             pool.query('SELECT symbol FROM currencies', async (err, currencyRows) => {
//                 if (err) {
//                     console.error('Error fetching currencies:', err);
//                     return;
//                 }

//                 const currencySymbols = currencyRows.map(row => row.symbol.toUpperCase());

//                 try {
//                     const priceResponse = await axios.get('https://api.binance.com/api/v3/ticker/24hr');
//                     const priceData = priceResponse.data;

//                     const updates = [];

//                     for (const pair of tradingPairs) {
//                         const pairData = priceData.find(item => item.symbol === pair);
//                         if (pairData) {
//                             const price = pairData.lastPrice;
//                             const changePercent = pairData.priceChangePercent;
//                             updates.push([price, changePercent, pair]);
//                         } else {
//                             console.log(`Pair ${pair} not found in Binance API data.`);
//                         }
//                     }

//                     // Update crypto_pair table
//                     const updatePromises = updates.map(update => {
//                         return new Promise((resolve, reject) => {
//                             pool.query(
//                                 'UPDATE crypto_pair SET current_price = ?, change_in_price = ? WHERE pair_symbol = ?',
//                                 update,
//                                 (error) => {
//                                     if (error) {
//                                         console.error(`Error updating crypto_pair for ${update[2]}:`, error);
//                                         reject(error);
//                                     } else {
//                                         resolve();
//                                     }
//                                 }
//                             );
//                         });
//                     });

//                     // Update currencies table if symbol matches (e.g., BTCUSDT)
//                     const currencyUpdatePromises = updates.map(update => {
//                         const [price, changePercent, symbol] = update;

//                         for (const currency of currencySymbols) {
//                             if (symbol === currency + 'USDT') {
//                                 return new Promise((resolve, reject) => {
//                                     pool.query(
//                                         'UPDATE currencies SET usdtprice = ?, change_in_price = ? WHERE symbol = ?',
//                                         [price, changePercent, currency],
//                                         (error) => {
//                                             if (error) {
//                                                 console.error(`Error updating currencies for ${currency}:`, error);
//                                                 reject(error);
//                                             } else {
//                                                 resolve();
//                                             }
//                                         }
//                                     );
//                                 });
//                             }
//                         }

//                         return Promise.resolve();
//                     });

//                     await Promise.all([...updatePromises, ...currencyUpdatePromises]);

//                 } catch (apiError) {
//                     console.error('Error fetching price data from Binance:', apiError);
//                 }
//             });
//         });
//     } catch (error) {
//         console.error('Error in fetchAndUpdatePrices:', error);
//     }
// }

// // Run the job every 5 seconds
// cron.schedule('*/30 * * * * *', fetchAndUpdatePrices);

// // Optional: Initial DB connection test
// pool.getConnection((err, connection) => {
//     if (err) {
//         console.error('Database connection failed:', err);
//     } else {
//         console.log('Connected to the database.');
//         connection.release();
//     }
// });


// // Function to fetch active trading pairs and their prices
// // async function fetchAndUpdatePrices() {
// //     try {
// //         // Fetch all pairs from the database
// //         pool.query('SELECT pair_symbol FROM crypto_pair WHERE status = "ZERO"', async (error, results) => {
// //             if (error) {
// //                 console.error('Error fetching pairs from database:', error);
// //                 return;
// //             }

// //             const tradingPairs = results.map(row => row.pair_symbol); // Extract pair symbols

// //             // Fetch prices for all trading pairs from Binance API
// //             const priceResponse = await axios.get('https://api.binance.com/api/v3/ticker/24hr');
// //             const priceData = priceResponse.data;
   
// //             // Prepare an array for batch updates
// //             const updates = [];

// //             for (const pair of tradingPairs) {
// //                 const pairData = priceData.find(item => item.symbol === pair);
// //                 if (pairData) {
// //                     const price = pairData.lastPrice; // Current price
// //                     const priceChangePercent = pairData.priceChangePercent; // Change in price percentage

// //                     // Collect updates for batch processing
// //                     updates.push([price, priceChangePercent, pair]);
// //                 } else {
// //                     console.log(`Pair ${pair} not found in Binance API data.`);
// //                 }
// //             }
// //               console.log(updates);
// //             // Perform batch update
// //             if (updates.length > 0) {
// //                 const updatePromises = updates.map(update => {
// //                     return new Promise((resolve, reject) => {
// //                         pool.query(
// //                             'UPDATE crypto_pair SET current_price = ?, change_in_price = ? WHERE pair_symbol = ?',
// //                             update,
// //                             (error, results) => {
// //                                 if (error) {
// //                                     console.error(`Error updating price for ${update[2]}:`, error);
// //                                     reject(error);
// //                                 } else {
                                    
// //                                     // console.log(`Updated price for ${update[2]}: ${update[0]} Change Percent: ${update[1]}%`);
// //                                     resolve();
// //                                 }
// //                             }
// //                         );
// //                     });
// //                 });

// //                 // Wait for all updates to complete
// //                 await Promise.all(updatePromises);
// //             }
// //         });
// //     } catch (error) {
// //         console.error('Error fetching trading pairs or prices:', error);
// //     }
// // }