const xlsx = require('xlsx');
const axios = require('axios');
const mysql = require('mysql2/promise');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const fs = require('fs');

const BITGET_API = 'https://api.bitget.com/api/spot/v1/public/products';

const workbookPath = path.join(__dirname, 'coins.xlsx');
const workbook = xlsx.readFile(workbookPath);
const sheet = workbook.Sheets[workbook.SheetNames[0]];
const data = xlsx.utils.sheet_to_json(sheet);

const dbConfig = {
  host: '10.236.2.140',
  user: 'bitzup_crypto_user',
  password: 'shjghy167827HJG8H9Pr',
  database: 'bitzup_crypto_db',
};

const generateUniqueId = async (prefix, length) => {
  let uuid = uuidv4().replace(/-/g, "");
  let uuidLength = length - prefix.length;
  let trimmedUuid = uuid.substring(0, uuidLength);
  return (prefix + trimmedUuid).toUpperCase();
};

const logToFile = (message, filename = 'bitget-missing.log') => {
  fs.appendFileSync(filename, `${new Date().toISOString()} - ${message}\n`);
};

const run = async () => {
  const connection = await mysql.createConnection(dbConfig);

  const [existingRows] = await connection.execute('SELECT symbol FROM currencies');
  const existingSymbols = new Set(existingRows.map(r => r.symbol.toUpperCase()));

  const { data: exchangeInfo } = await axios.get(BITGET_API);
  const bitgetSymbols = exchangeInfo.data;

  for (const row of data) {
    const symbol = row['Ticker'].toUpperCase();

    if (existingSymbols.has(symbol)) {
      console.log(`Skipping ${symbol}, already exists.`);
      row['Listed'] = 'Yes';
      continue;
    }

    const coinName = row['Coin Name'];
    const bitgetInfo = bitgetSymbols.find(s => s.baseCoin.toUpperCase() === symbol);

    if (!bitgetInfo) {
      logToFile(`Skipping ${symbol}, not found on Bitget.`);
      console.log(`Skipping ${symbol}, not found on Bitget.`);
      row['Listed'] = 'No';
      continue;
    }

    row['Listed'] = 'Yes'; // Inserted successfully

    const insertData = {
      currency_id: await generateUniqueId(symbol, 10),
      coin: coinName,
      decimal: 6,
      coin_decimal: parseInt(bitgetInfo.priceScale),
      qty_decimal: parseInt(bitgetInfo.quantityScale),
      price_decimal: parseInt(bitgetInfo.priceScale),
      symbol: symbol,
      icon: `${symbol.toLowerCase()}.png`,
      chart_id: null,
      status: 'Active',
      pro_api_id: 1,
      trade_status: 1,
      limit_order: 0,
      pro_trade: 0,
      usdtprice: 0,
      change_in_price: 0,
      chain: '',
      column_name: '',
      table_column: '',
      coin_name: symbol,
      popular: 0,
      hot: 0,
      withdrawl_fees: 0,
      withdraw: 'Inactive',
      deposit: 'Inactive',
      ext_withdraw: 'Inactive',
      bnbchain: ''
    };

    const columns = Object.keys(insertData).map(col => `\`${col}\``).join(', ');
    const placeholders = Object.keys(insertData).map(() => '?').join(', ');
    const values = Object.values(insertData);

    await connection.execute(`INSERT INTO currencies (${columns}) VALUES (${placeholders})`, values);
    console.log(`Inserted: ${symbol}`);
  }

  await connection.end();

  // ✅ Update the Excel file with new "Exists" column
  const updatedSheet = xlsx.utils.json_to_sheet(data);
  workbook.Sheets[workbook.SheetNames[0]] = updatedSheet;
  xlsx.writeFile(workbook, workbookPath);  // overwrite same file
};

run().catch(console.error);
