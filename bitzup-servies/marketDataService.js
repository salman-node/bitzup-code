import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';
import { redisClient } from './config/redisConnection.js';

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
