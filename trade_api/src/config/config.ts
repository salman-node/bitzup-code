import dotenv from 'dotenv';
dotenv.config();

interface EnvironmentVariables {
  port: string | number;
  JWT_secret_key: string;
  HTTP_BAD_REQUEST: string | number;
  HTTP_UNAUTHORISED: number;
  HTTP_FORBIDDEN: number;
  HTTP_NOTFOUND: number;
  HTTP_SERVER_ERROR: number;
  HTTP_SUCCESS: number;
  HTTP_SUCCESSFULLY_CREATED: number;
  REDIS_HOST:string;
  REDIS_PORT:number;
  REDIS_USER:string;
  REDIS_AUTH:string;
}

const config: EnvironmentVariables = {
  port: process.env.PORT || 10007,
  JWT_secret_key: process.env.JWT_secret_key || '12345-55555-09876-54321',
  HTTP_BAD_REQUEST: parseInt(process.env.HTTP_BAD_REQUEST || '200', 10),
  HTTP_UNAUTHORISED: parseInt(process.env.HTTP_UNAUTHORISED || '401', 10),
  HTTP_FORBIDDEN: parseInt(process.env.HTTP_FORBIDDEN || '403', 10),
  HTTP_NOTFOUND: parseInt(process.env.HTTP_NOTFOUND || '404', 10),
  HTTP_SERVER_ERROR: parseInt(process.env.HTTP_SERVER_ERROR || '500', 10),
  HTTP_SUCCESS: parseInt(process.env.HTTP_SUCCESS || '200', 10),
  HTTP_SUCCESSFULLY_CREATED: parseInt(process.env.HTTP_SUCCESSFULLY_CREATED || '201', 10),
 
  //redis connection details
  REDIS_HOST: process.env.REDIS_HOST || "",
  REDIS_PORT:  18514,
  REDIS_USER: process.env.REDIS_USER || 'default',
  REDIS_AUTH: process.env.REDIS_AUTH || '',
};

export const AdminBinanceAccounts = [
  {
    name: process.env.AccountName1,
    binance_url: process.env.BINANCE_URL1,
    apiKey: process.env.BINANCE_API_KEY_1,
    apiSecret: process.env.BINANCE_API_SECRET_1,
    binance_ws_url: process.env.BINANCE_WS_URL1 ,
  },
  {
    name: process.env.AccountName2 ,
    binance_url: process.env.BINANCE_URL2,  // mainnet url
    apiKey: process.env.BINANCE_API_KEY_2,
    apiSecret: process.env.BINANCE_API_SECRET_2 ,
    binance_ws_url: process.env.BINANCE_WS_URL2        ///"wss://stream.binance.com:9443",
  },
  
  // Add more accounts as needed
];

export const AdminBitgetAccounts = [
  {
    name: process.env.BitgetAccountName1  ,
    baseUrl: process.env.BITGET_URL1 ,
    apiKey: process.env.BITGET_API_KEY_1 ,
    apiSecret: process.env.BITGET_API_SECRET_1 ,
    apiPassPhrase: process.env.BITGET_API_PASSPHRASE_1 ,
    orderPath: process.env.BITGET_OREDER_URL1 ,
    cancelOrderPath: process.env.BITGET_CANCEL_URL1,
    orderInfoPath: process.env.BITGET_ORDER_INFO_URL1,
    balancePath: process.env.BITGET_BALANCE_URL1
  },
  {
    name: process.env.BitgetAccountName2  ,
    baseUrl: process.env.BITGET_URL2 ,
    apiKey: process.env.BITGET_API_KEY_2 ,
    apiSecret: process.env.BITGET_API_SECRET_2,
    apiPassPhrase: process.env.BITGET_API_PASSPHRASE_2,
    orderPath: process.env.BITGET_OREDER_URL2 ,
    cancelOrderPath: process.env.BITGET_CANCEL_URL2,
    orderInfoPath: process.env.BITGET_ORDER_INFO_URL2 ,
    balancePath: process.env.BITGET_BALANCE_URL2
  },
  {
    name: process.env.BitgetAccountName3,
    baseUrl: process.env.BITGET_URL3,
    apiKey: process.env.BITGET_API_KEY_3,
    apiSecret: process.env.BITGET_API_SECRET_3,
    apiPassPhrase: process.env.BITGET_API_PASSPHRASE_3,
    orderPath: process.env.BITGET_OREDER_URL3,
    cancelOrderPath: process.env.BITGET_CANCEL_URL3,
    orderInfoPath: process.env.BITGET_ORDER_INFO_URL3,
    balancePath: process.env.BITGET_BALANCE_URL3 
  },
];



export { config };