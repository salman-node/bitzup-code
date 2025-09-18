const axios = require("axios");
const mysql = require("mysql2/promise");
const fs = require("fs");
const path = require("path");

const BITGET_URL = "https://api.bitget.com/api/spot/v1/market/tickers";
const QUOTE_ASSET_ID = "USDT7B6D0D";
const API_ID = "bitget";

const LOG_FILE = path.join(__dirname, "bitget_pair_log.txt");

function logMessage(message) {
  fs.appendFileSync(LOG_FILE, `${new Date().toISOString()} - ${message}\n`);
}

(async () => {
  const connection = await mysql.createConnection({
  host: '10.236.2.140',
  user: 'bitzup_crypto_user',
  password: 'shjghy167827HJG8H9Pr',
  database: 'bitzup_crypto_db',
  });

  try {
    const [currencies] = await connection.execute(`
      SELECT id, currency_id, symbol, icon, qty_decimal, price_decimal
      FROM currencies
      WHERE status = 'Active'
    `);

    const [existingPairs] = await connection.execute(`
      SELECT pair_symbol FROM crypto_pair WHERE quote_asset_id = ?
    `, [QUOTE_ASSET_ID]);

    const existingSymbols = new Set(existingPairs.map(row => row.pair_symbol.toUpperCase()));

    const { data } = await axios.get(BITGET_URL);
    const marketData = data.data || [];

    const bitgetSymbols = {};
    marketData.forEach(item => {
      bitgetSymbols[item.symbol.toUpperCase()] = item;
    });

    for (const coin of currencies) {
      const pairSymbol = `${coin.symbol.toUpperCase()}USDT`;

      if (existingSymbols.has(pairSymbol)) {
        continue;
      }

      const ticker = bitgetSymbols[pairSymbol];
      if (!ticker) {
        logMessage(`Skipping ${coin.symbol}, not found on Bitget`);
        continue;
      }

      const {
        lastPr,
        baseVol,
        change24h
      } = ticker;

      const insertQuery = `
        INSERT INTO crypto_pair (
          base_asset_id, quote_asset_id, pair_symbol, current_price, volume,
          min_base_qty, max_base_qty, min_quote_qty, max_quote_qty,
          trade_fee, icon, trade_status, pro_trade, change_in_price,
          quantity_decimal, price_decimal, api_id, popular, status
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;



      const values = [
        coin.currency_id,
        QUOTE_ASSET_ID,
        pairSymbol,
        0,
        0,
        0.001,
        10000000,
        10,
        9000000,
        0.1,
        coin.icon,
        1,
        1,
        parseFloat(change24h),
        coin.qty_decimal,
        coin.price_decimal,
        API_ID,
        0,
        "ONE"
      ];

      try{
        await connection.execute(insertQuery, values);
    }catch(err){
        console.log(`❌ Skipped ${pairSymbol}: ${err.message}`);
      }
      logMessage(`Inserted new pair: ${pairSymbol}`);
    }

    console.log("✅ Pair insertion completed.");
  } catch (err) {
    console.error("❌ Error:", err.message);
    logMessage(`Error: ${err.stack}`);
  } finally {
    await connection.end();
  }
})();
