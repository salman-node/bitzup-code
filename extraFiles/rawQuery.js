// $body = [
// 		            "sortOrder" => 'asc',
// 		            "pageSize" => 100,
// 		        ];    

// 		$queryString = http_build_query($body);
// 		$piUrl = 'https://scapi.pi42.com';
// 		$partnerName = 'suncrypto';
// 		$timestamp = (string) round(microtime(true) * 1000);

// 		$data = [
// 		    'timestamp' => $timestamp,
// 		    'partner-name' => $partnerName,
// 		];

// 		$jsonData = json_encode($data);

// 		$signature = null;
// 		if (!openssl_sign($jsonData, $signature, $privateKey, OPENSSL_ALGO_SHA256)) {
// 		    die('Failed to sign data');
// 		}

// 		$headerSig = bin2hex($signature);

// 		$jwtToken = $this->jwtTokenMaster(); 

// 		if($jwtToken == ""){
// 		    die('Failed to creation');
// 		}
// 		$headers = [
// 		    'Content-Type: application/json',
// 		    'partner-name: ' . $partnerName,
// 		    'header-sig: ' . $headerSig,
// 		    'timestamp: ' . $timestamp,
// 		    'cookie: ' . $jwtToken,
// 		];

// 		$url = $piUrl.'/v1/order/order-history-sync?'.$queryString;

// 		$ch = curl_init();

// 		// Set cURL options
// 		curl_setopt($ch, CURLOPT_URL, $url);
// 		curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
// 		curl_setopt($ch, CURLOPT_HTTPGET, true);
// 		curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);

// 		// Execute cURL request and capture the response
// 		$response1 = curl_exec($ch);

// 		// Close cURL session
// 		curl_close($ch);

// 		$response = json_decode($response1);



// const mysql = require('mysql2/promise');
// const moment = require('moment-timezone');
// const countryData = require('country-data');

// async function testConnection() {
//   try {
//     const connection = await mysql.createConnection({
//       host: '10.236.2.140',
//       user: 'bitzup_crypto_user',
//       password: 'shjghy167827HJG8H9Pr', // Use your actual password here, NOT url encoded
//       database: 'bitzup_crypto_db',
//     });

//     await connection.connect();

//   const [rows] = await connection.execute('SELECT id, phonecode FROM countries');

//   for (const row of rows) {
//     const callingCode = row.phonecode.toString();

//     const country = countryData.countries.all.find((c) =>
//       c.countryCallingCodes.includes('+' + callingCode)
//     );

//     if (!country) {
//       console.log(`❌ No country found for phonecode: ${callingCode}`);
//       continue;
//     }

//     const isoCode = country.alpha2;
//     const timezones = moment.tz.zonesForCountry(isoCode);

//     if (!timezones || timezones.length === 0) {
//       console.log(`❌ No timezone found for ${country.name}`);
//       continue;
//     }

//     // Pick the first timezone
//     const timezone = timezones[0];
//     const offsetMinutes = moment.tz(timezone).utcOffset();
//     const sign = offsetMinutes >= 0 ? '+' : '-';
//     const hours = Math.floor(Math.abs(offsetMinutes) / 60);
//     const minutes = Math.abs(offsetMinutes) % 60;

//     // Format: UTC+HH:mm or UTC-HH:mm
//     const formattedUTC = `${sign}${hours}:${minutes.toString().padStart(2, '0')}`;

//     await connection.execute(
//       'UPDATE countries SET timezone_utc = ? WHERE id = ?',
//       [formattedUTC, row.id]
//     );

//     console.log(`✅ Updated ${country.name} → ${formattedUTC}`);
//   }

//   await connection.end();
//   } catch (err) {
//     console.error('Connection error:', err);
//   }
// }

// testConnection();
const axios = require("axios");
const mysql = require("mysql2/promise");

const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

const PLATFORM_MAPPING = {
  "ETHEREUM": "ERC20",
  "ERC-20": "ERC20",
  "ERC20": "ERC20",
  "BNB SMART CHAIN (BEP20)": "BSC",
  "BEP20": "BSC",
  "BNB": "BSC",
  "BINANCE SMART CHAIN": "BSC",
  "BINANCE CHAIN": "BSC",
  "ARBITRUM": "ARBITRUM",
  "ARBITRUM ONE": "ARBITRUM",
  "POLYGON": "POLYGON",
  "POLYGON MAINNET": "POLYGON",
  "MATIC": "POLYGON",
  "OPTIMISM": "OPTIMISM",
  "AVALANCHE C-CHAIN": "AVALANCHE",
  "AVALANCHE": "AVALANCHE",
  "BASE": "BASE",
  "TRON": "TRON",
  "TRON20": "TRON",
  "TRC20": "TRON",
  "SOLANA": "SOLANA",
  "BITCOIN": "BITCOIN",
};

const HEADERS = {
  'X-CMC_PRO_API_KEY': "5b5276dd-ed85-4bbb-8bf0-3628be29252f",
};

(async () => {
  const connection = await mysql.createConnection({
    host: '10.236.2.140',
    user: 'bitzup_crypto_user',
    password: 'shjghy167827HJG8H9Pr',
    database: 'bitzup_crypto_db',
  });

  const [chains] = await connection.query(`SELECT chain_id, chain_name FROM chains`);
  const chainMap = {};
  chains.forEach((chain) => {
    chainMap[chain.chain_name.toUpperCase()] = chain.chain_id;
  });

  const [currencies] = await connection.query(`SELECT currency_id, symbol FROM currencies WHERE status='Active'`);
  console.log(`🔍 Found ${currencies.length} currencies`);

  for (const currency of currencies) {
    const symbol = currency.symbol.toUpperCase();
    let cmcId;

    try {
      const searchRes = await axios.get(`https://pro-api.coinmarketcap.com/v1/cryptocurrency/map?symbol=${symbol}`, { headers: HEADERS });
      const found = searchRes.data.data.find(c => c.symbol.toUpperCase() === symbol);
      if (!found) {
        console.log(`❌ CMC ID not found for symbol: ${symbol}`);
        continue;
      }
      cmcId = found.id;
      console.log(`🔗 Found ${symbol} CMC ID: ${cmcId}`);
    } catch (err) {
      console.log(`❌ Error fetching CMC ID for ${symbol}: ${err.message}`);
      continue;
    }

    await sleep(5000); // throttle

    try {
      const detailRes = await axios.get(`https://pro-api.coinmarketcap.com/v2/cryptocurrency/info?id=${cmcId}`, { headers: HEADERS });
      const tokenData = detailRes.data.data[cmcId];

      let platformList = [];

      if (Array.isArray(tokenData.contract_address)) {
        platformList = tokenData.contract_address;
      } else if (tokenData.platform) {
        platformList = [tokenData.platform];
      }

      if (!platformList || platformList.length === 0) {
        console.log(`⚠️ No contract addresses for ${symbol}`);
        continue;
      }

      for (const platform of platformList) {
        const platformName = platform?.platform?.name || platform?.name;
        const address = platform.token_address || platform.contract_address;

        if (!platformName || !address) continue;

        const cleanPlatformName = platformName.trim().toUpperCase();
        const chainName = PLATFORM_MAPPING[cleanPlatformName];

        if (!chainName) {
          console.log(`⚠️ Unmapped platform: ${cleanPlatformName}`);
          continue;
        }

        const networkId = chainMap[chainName];
        if (!networkId) {
          console.log(`⚠️ Chain not found in DB: ${chainName}`);
          continue;
        }

        const [exists] = await connection.query(
          `SELECT 1 FROM currency_network WHERE currency_id = ? AND network_id = ? LIMIT 1`,
          [currency.currency_id, networkId]
        );
        if (exists.length > 0) {
          console.log(`🔁 Already exists: ${symbol} on ${chainName}`);
          continue;
        }

        await connection.query(
          `INSERT INTO currency_network (currency_id, network_id, contract_address, status)
           VALUES (?, ?, ?, ?)`,
          [currency.currency_id, networkId, address, "Active"]
        );
        console.log(`✅ Inserted ${symbol} on ${chainName}: ${address}`);
      }
    } catch (err) {
      console.log(`❌ Error fetching contract data for ${symbol}: ${err.message}`);
    }

    await sleep(5000);
  }

  await connection.end();
})();
