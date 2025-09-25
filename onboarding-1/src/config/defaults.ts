import * as dotenv from 'dotenv';
dotenv.config();

export default {
  port: process.env.PORT || 4002,
  saltworkFactor: 10,
  encryptionKey: process.env.ENCRYPTION_KEY || "8e5bfdcfb13b59e08b0ceec9e398aedce1b3bdc92ef1d5941dcccf123e026c26",
  jwtsecret: process.env.JWT_SECRET || "",
  jwtExp: '15d',
  BASE_URL:
    process.env.APP_ENV === 'development'
      ? 'http://localhost:4002'
      : 'http://192.46.213.147:4002',
  zoho_token: process.env.ZOHO_TOKEN,
  zepto_url: 'https://api.zeptomail.in/v1.1/email',

  binance: {
  exchange: "binance",
  marketData_url: "https://api.binance.com/api/v3/ticker/24hr",
  aggTrades_url: "https://api.binance.com/api/v3/aggTrades",
  orderBook_ur: "https://api.binance.com/api/v3/depth",
  },
  bitget: {
  exchange: "bitget",
  marketData_url: "https://api.bitget.com/api/v2/spot/market/tickers",
  aggTrades_url: "https://api.bitget.com/api/v2/spot/market/fills-history",
  orderBook_ur: "https://api.bitget.com/api/v2/spot/market/orderbook",
  },
  //branch.io config
  BRANCH_API_KEY: process.env.BRANCH_API_KEY ,
  BRANCH_SECRET_KEY: process.env.BRANCH_SECRET_KEY,
  BRANCH_URL : process.env.BRANCH_URL || 'https://api2.branch.io/v1/url',
  IOS_URL: process.env.IOS_URL || "https://i.diawi.com/sZXPEr",
  ANDROID_URL: process.env.ANDROID_URL ,

  ICON_URL:process.env.ICON_URL,
  FLAG_URL: process.env.FLAG_URL,
  
    //redis connection details
  REDIS_HOST: process.env.REDIS_HOST ,
  REDIS_PORT:  18514,
  REDIS_USER: process.env.REDIS_USER || 'default',
  REDIS_AUTH: process.env.REDIS_AUTH,

  s3endpoint: process.env.s3endpoint || "https://sgp1.digitaloceanspaces.com",
  s3accessKeyId: process.env.s3accessKeyId || 'DO801QNWL6XP32BZ2N3Y',   // your key
  s3secretAccessKey: process.env.s3secretAccessKey || '3nY48z0ICburRfNmwGLT8KwqDc0J1RDu6O8S3vMhPC4', // your secret
};
