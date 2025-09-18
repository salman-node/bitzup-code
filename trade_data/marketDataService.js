import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';
import { redisClient } from './config/redisConnection.js';
import axios from 'axios';

redisClient.connect().then(() => {
  console.log('Connected to Redis');
}).catch((error) => {
  console.error('Error connecting to Redis:', error);
});

dotenv.config();

const app = express();

// Trust proxy (e.g., for Heroku)
app.set('trust proxy', true);

// Initialize Prisma
const prisma = new PrismaClient();

app.use(cors({
  origin: '*',
  optionsSuccessStatus: 200,
}));

// const limiter = rateLimit({
//   windowMs: 1 * 60 * 1000, // 1 minutes
//   max: 50*2, // limit each IP to 100 requests per windowMs
//   handler: (req, res, next) => {
//     res.status(429).send('You have exceeded the rate limit!');
//   },
//   message: 'You have exceeded the rate limit!',
//   headers: {
//     'Retry-After': 60, // 1 minute
//   },
// });

// Apply the rate limiter to all routes
// app.use(limiter);


app.get('/exchangeinfo', async (req, res) => {
  try {
    const cacheKey = 'market_summary';
    const cached = await redisClient.get(cacheKey);
    if (cached) {
      console.log("✅ Redis hit: summary");
      return res.status(200).json(JSON.parse(cached));
    }
    console.log('from db')
    // Fetch data from DB
    const ICON_BASE_URL = process.env.PAIR_ICON_BASE_URL || 'https://bitzupicons.blr1.cdn.digitaloceanspaces.com/';

    const formatWithIconUrl = (list) => {
      return list.map(item => ({
        ...item,
        coin_icon: ICON_BASE_URL + item.coin_icon
      }));
    };

    const hot = await prisma.$queryRaw`
SELECT 
  cp.id as pair_id,
  cp.base_asset_id,
  cp.quantity_decimal,
  cp.price_decimal,
  cp.quote_asset_id,
  cp.pair_symbol,
  cp.current_price,
  cp.popular,
  cp.change_in_price,
  cp.volume,
  cp.api_id,
  c1.symbol AS base_asset_symbol,
  c1.icon as coin_icon,
  c2.symbol AS quote_asset_symbol
FROM 
  crypto_pair cp
INNER JOIN 
  currencies c1 ON cp.base_asset_id = c1.currency_id
INNER JOIN 
  currencies c2 ON cp.quote_asset_id = c2.currency_id 
WHERE 
  cp.status = 'ONE' and cp.popular = 1`;

    const gainers = await prisma.$queryRaw`
SELECT 
  cp.id as pair_id,
  cp.base_asset_id,
  cp.quantity_decimal,
  cp.price_decimal,
  cp.quote_asset_id,
  cp.pair_symbol,
  cp.current_price,
  cp.popular,
  cp.change_in_price,
  cp.volume,
  cp.api_id,
  c1.symbol AS base_asset_symbol,
  c1.icon as coin_icon,
  c2.symbol AS quote_asset_symbol
FROM 
  crypto_pair cp
INNER JOIN 
  currencies c1 ON cp.base_asset_id = c1.currency_id
INNER JOIN 
  currencies c2 ON cp.quote_asset_id = c2.currency_id 
WHERE 
  cp.status = 'ONE' 
ORDER BY 
  cp.change_in_price DESC
LIMIT 10`;

    const losers = await prisma.$queryRaw`
SELECT 
  cp.id as pair_id,
  cp.base_asset_id,
  cp.quantity_decimal,
  cp.price_decimal,
  cp.quote_asset_id,
  cp.pair_symbol,
  cp.current_price,
  cp.popular,
  cp.change_in_price,
  cp.volume,
  cp.api_id,
  c1.symbol AS base_asset_symbol,
  c1.coin as coin_name,
  c1.icon as coin_icon,
  c2.symbol AS quote_asset_symbol
FROM 
  crypto_pair cp
INNER JOIN 
  currencies c1 ON cp.base_asset_id = c1.currency_id
INNER JOIN 
  currencies c2 ON cp.quote_asset_id = c2.currency_id 
WHERE 
  cp.status = 'ONE' 
ORDER BY
  cp.change_in_price ASC 
LIMIT 10`;


    const topVolumePairs = await prisma.$queryRaw`
  SELECT 
    cp.id as pair_id,
    cp.base_asset_id,
    cp.quantity_decimal,
    cp.price_decimal,
    cp.quote_asset_id,
    cp.pair_symbol,
    cp.current_price,
    cp.volume,
    cp.api_id,
    cp.popular,
    cp.change_in_price,
    c1.symbol AS base_asset_symbol,
    c1.coin AS coin_name,
    c1.icon AS coin_icon,
    c2.symbol AS quote_asset_symbol
  FROM 
    crypto_pair cp
  INNER JOIN 
    currencies c1 ON cp.base_asset_id = c1.currency_id
  INNER JOIN 
    currencies c2 ON cp.quote_asset_id = c2.currency_id
  WHERE 
    cp.status = 'ONE'
  ORDER BY 
    cp.volume DESC
  LIMIT 10
`;


    // 🔁 Add full icon URL
    const result = {
      "Hot": formatWithIconUrl(hot),
      "Gainers": formatWithIconUrl(gainers),
      "Losers": formatWithIconUrl(losers),
      "24h Vol": formatWithIconUrl(topVolumePairs)
    };


    await redisClient.setEx(cacheKey, 900, JSON.stringify(result));

    return res.status(200).json(result);

  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

app.get('/exchangeinfoall', async (req, res) => {
  try {
    const cacheKey = 'market_all_pairs';
    const cached = await redisClient.get(cacheKey);
    if (cached) {
      console.log("✅ Redis hit: all pairs");
      return res.status(200).json(JSON.parse(cached));
    }

    const pairs = await prisma.$queryRaw`
      SELECT 
        cp.id as pair_id,
        cp.base_asset_id,
        cp.quantity_decimal,
        cp.price_decimal,
        cp.quote_asset_id,
        cp.pair_symbol,
        cp.current_price,
        cp.popular,
        cp.change_in_price,
        cp.volume,
        cp.api_id,
        c1.symbol AS base_asset_symbol,
        c1.coin as coin_name,
        c1.icon as coin_icon,
        c2.symbol AS quote_asset_symbol
      FROM 
        crypto_pair cp
      INNER JOIN 
        currencies c1 ON cp.base_asset_id = c1.currency_id
      INNER JOIN 
        currencies c2 ON cp.quote_asset_id = c2.currency_id 
      WHERE 
        cp.status = 'ONE'
    `;

    const ICON_BASE_URL = process.env.PAIR_ICON_BASE_URL || 'https://bitzupicons.blr1.cdn.digitaloceanspaces.com/';

    const formatWithIconUrl = (list) => {
      return list.map(item => ({
        ...item,
        coin_icon: ICON_BASE_URL + item.coin_icon
      }));
    };


    await redisClient.setEx(cacheKey, 900, JSON.stringify(formatWithIconUrl(pairs)));

    return res.status(200).json(formatWithIconUrl(pairs));

  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

app.get('/getsupportinfo', async (req, res) => {
  try {
    const SUPPORT_CACHE_KEY = 'support_data_cache';
    const CACHE_TTL_SECONDS = 3600 * 24 // 60 minutes
    // 1. Check Redis cache
    const cached = await redisClient.get(SUPPORT_CACHE_KEY);
    if (cached) {
      console.log("✅ Redis hit: support info");
      return res.status(200).json(JSON.parse(cached));
    }

    // 2. Fetch from MySQL
    const rows = await prisma.support_data.findMany({
      select: {
        topic: true,
        question: true,
        url: true
      }
    });

    // 3. Transform into nested structure
    const grouped = rows.reduce((acc, curr) => {
      if (!acc[curr.topic]) {
        acc[curr.topic] = [];
      }
      acc[curr.topic].push({
        question: curr.question,
        url: curr.url
      });
      return acc;
    }, {});

    const topics = Object.entries(grouped).map(([topic, questions]) => ({
      topic,
      questions
    }));

    const result = {
      topics,
      support_url: 'https://bitzup.freshdesk.com'
    };

    // 4. Cache in Redis
    await redisClient.set(SUPPORT_CACHE_KEY, JSON.stringify(result));

    res.status(200).json(result);

  } catch (err) {
    console.error('Error fetching support info:', err);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});


const userIds = [
  // 'UCED8C34EA91',
  'UCA1AF1EE451',
  // 'U1752AB6D791',
];

const pairIds = ["7","12"];

// 🔐 Token mapping by user_id
const userTokens = {
  // UCED8C34EA91: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl9zdHJpbmciOiJjM2M0MTU1OTFhMDhhNmU2Zjg0OWRhOGFiYzc0NjFhMjIxZGFhZjUwIiwiZW1haWwiOiJNb2hhbW1hZGh1c3NhaW45NTcxOEBnbWFpbC5jb20iLCJpYXQiOjE3NTI3MzIwMDksImV4cCI6MTc2MTM3MjAwOX0.nIsWJbtj3y1ibuA0tqOPSB1SuzdB--_WILUwfhgo41A',
  UCA1AF1EE451: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl9zdHJpbmciOiIzMGYxMzIxYTc0YmI1MzljZmNiODRhNDAxNzQyMGQ5ODhjMGQ0YzRhIiwiaWF0IjoxNzU1MzQzODEwLCJleHAiOjE3NTY2Mzk4MTB9.YHV_uLZy3G3VOC7cGs_VoXBKARtAPu2DaamO8xFGAkI',
  // U1752AB6D791: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl9zdHJpbmciOiI5MzNmM2ExMDE3ZDk3ZTYwMGQ2M2VkYmIwZjA2OTc2YmY4ODFhMWE5IiwiZW1haWwiOiJNZGh1c3NhaW5Ac3VuY3J5cHRvLmluIiwiaWF0IjoxNzUyNzMzNTEzLCJleHAiOjE3NjEzNzM1MTN9.g664W9qZX9WnKzNob9B1qf3pE7khjithZ1j8uylorfk',
};

const pairPriceMap = {
  12: "0.21600", // Example: DOGE/USDT
  7: "0.3111", // Example: XRP/USDT
};

const getRandomItem = (arr) => arr[(Math.random() * arr.length) | 0];

function generateOrderPayload(user_id) {
  return {
    user_id,
    pair_id: getRandomItem(pairIds),                                                                                                                                
    quote_volume: (Math.random() * 3 + 12).toFixed(0),
    order_type: 'market',
    device_type: 'loadtest',
    device_info: 'automated-script',
    api_id:'bitget'
  };
}

function generateOrderPayloadLimit(user_id) {
  const pair_id = getRandomItem(pairIds);
  const limit_price = pairPriceMap[pair_id] || "0.3100"; // default fallback

  return {
    user_id,
    pair_id,
    quote_volume: 0,
    base_volume: (Math.random() * 5 + 65).toFixed(0),
    limit_price,
    order_type: 'limit',
    device_type: 'loadtest',
    device_info: 'automated-script'
  };
}

app.get('/loadTest/limit', async (req, res) => {
  const user_id = getRandomItem(userIds);
  const token = userTokens[user_id];

  if (!token) {
    return res.status(401).json({ status: 'error', message: 'Token not found for user' });
  }

  const payload = generateOrderPayloadLimit(user_id);

  try {
    const response = await axios.post(
      'https://test.bitzup.com/order/user/place-sell-order',
      payload,
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        timeout: 5000
      }
    );

    console.log('✅ Order placed:', payload);

    return res.status(200).json({
      status: 'success',
      user_id: payload.user_id,
      pair_id: payload.pair_id,
      quote_volume: payload.base_volume,
      response: response.data
    });

  } catch (error) {
    console.error('❌ Order failed:', payload, error.response?.data || error.message);

    return res.status(500).json({
      status: 'error',
      user_id: payload.user_id,
      pair_id: payload.pair_id,
      quote_volume: payload.quote_volume,
      error: error.response?.data || error.message
    });
  }
});

app.get('/loadTest', async (req, res) => {
  const user_id = getRandomItem(userIds);
  const token = userTokens[user_id];

  console.log('User ID:', user_id);

  if (!token) {
    return res.status(401).json({ status: 'error', message: 'Token not found for user' });
  }

  const payload = generateOrderPayload(user_id);
console.log('Generated Payload:', payload);
  try {
    const response = await axios.post(
      'https://test.bitzup.com/order/user/place-buy-order',
      payload,
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        timeout: 5000
      }
    );

    console.log('✅ Order placed:', response.data);

    return res.status(200).json({
      status: 'success',
      user_id: payload.user_id,
      pair_id: payload.pair_id,
      quote_volume: payload.base_volume,
      response: response.data
    });

  } catch (error) {
    console.error('❌ Order failed:', payload, error.response?.data || error.message);

    return res.status(500).json({
      status: 'error',
      user_id: payload.user_id,
      pair_id: payload.pair_id,
      quote_volume: payload.quote_volume,
      error: error.response?.data || error.message
    });
  }
});





const port = 4005;
app.listen(port, () => {
  console.log(`Server started on port ${port}`);
});

// app.get('/topGainers',limiter,async (req, res) => {
//   console.log('topGainers')
//   try {
//     // Query the database to retrieve
//     const topGainers = await prisma.$queryRaw`
//     SELECT
//       cp.pair_id,
//       cp.base_asset_id,
//       cp.quantity_decimal,
//       cp.price_decimal,
//       cp.quote_asset_id,
//       cp.pair_symbol,
//       cp.current_price,
//       cp.popular,
//       cp.change_in_price,
//       c1.symbol AS base_asset_symbol,
//       c2.symbol AS quote_asset_symbol
//     FROM
//       crypto_pair cp
//     INNER JOIN
//       currencies c1 ON cp.base_asset_id = c1.currency_id
//     INNER JOIN
//       currencies c2 ON cp.quote_asset_id = c2.currency_id
//     WHERE
//       cp.status = 'ZERO' AND cp.pair_symbol NOT LIKE '%INR%'
//     ORDER BY
//       cp.change_in_price DESC
//     LIMIT 10
//   `;

//     return res.send(topGainers);
//   } catch (error) {
//     console.error(error);
//     return res.status(500).send({ message: 'Internal Server Error' });
//   }
// });

// app.get('/topLosers',limiter,async (req, res) => {
//   try {
//     // Query the database to retrieve
//     const topLosers = await prisma.$queryRaw`
//   SELECT
//     cp.pair_id,
//     cp.base_asset_id,
//     cp.quantity_decimal,
//     cp.price_decimal,
//     cp.quote_asset_id,
//     cp.pair_symbol,
//     cp.current_price,
//     cp.popular,
//     cp.change_in_price,
//     c1.symbol AS base_asset_symbol,
//     c2.symbol AS quote_asset_symbol
//     crypto_pair cp
//   INNER JOIN
//     currencies c1 ON cp.base_asset_id = c1.currency_id
//   INNER JOIN
//     currencies c2 ON cp.quote_asset_id = c2.currency_id
//   WHERE
//     cp.status = 'ZERO' AND cp.pair_symbol NOT LIKE '%INR%'
//   ORDER BY
//     cp.change_in_price ASC
//   LIMIT 10
// `;

//     return res.send(topLosers);
//   } catch (error) {
//     console.error(error);
//     return res.status(500).send({ message: 'Internal Server Error' });
//   }
// });

// app.get('/hotCurrencies',limiter,async (req, res) => {
//   try {
//     //Query the database to retrieve
//     const topLosers = await prisma.$queryRaw`
//     SELECT
//       cp.pair_id,
//       cp.base_asset_id,
//       cp.quantity_decimal,
//       cp.price_decimal,
//       cp.quote_asset_id,
//       cp.pair_symbol,
//       cp.current_price,
//       cp.popular,
//       cp.change_in_price,
//       c1.symbol AS base_asset_symbol,
//       c2.symbol AS quote_asset_symbol
//     FROM
//       crypto_pair cp
//     INNER JOIN
//       currencies c1 ON cp.base_asset_id = c1.currency_id
//     INNER JOIN
//       currencies c2 ON cp.quote_asset_id = c2.currency_id
//     WHERE
//       cp.status = 'ZERO' AND cp.popular = 1 AND cp.pair_symbol NOT LIKE '%INR%'
//   `;

//     return res.send(topLosers);
//   } catch (error) {
//     console.error(error);
//     return res.status(500).send({ message: 'Internal Server Error' });
//   }
// });



// Start the Express server
