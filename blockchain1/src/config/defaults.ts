import * as dotenv from 'dotenv';
dotenv.config();

export default {
  port: 4004,
  saltworkFactor: 10,
  jwtsecret: process.env.JWT_SECRET || "",
  jwtExp: '15d',
  ICON_URL1: process.env.ICON_URL1 ||"https://bitzupicons.blr1.cdn.digitaloceanspaces.com/",
  ICON_URL: process.env.ICON_URL ||"https://bitzupicons.blr1.cdn.digitaloceanspaces.com/",
  BASE_URL:
  process.env.APP_ENV === 'development'
      ? 'http://localhost:4004'
      : 'http://localhost:4004',
  zoho_token: process.env.ZOHO_TOKEN,
  zepto_url: 'https://api.zeptomail.in/v1.1/email',
  HTTP_BAD_REQUEST: 400,
  HTTP_UNAUTHORISED: 401,
  HTTP_FORBIDDEN: 403,
  HTTP_NOTFOUND: 404,
  HTTP_SERVER_ERROR: 500,
  HTTP_SUCCESS: 200,
  HTTP_SUCCESSFULLY_CREATED: 201,
  Wallet_server_getAddress_url: process.env.Wallet_server_getAddress_url || '',
  wallet_server_token:process.env.wallet_server_token,

   
  //redis connection details
  REDIS_HOST: process.env.REDIS_HOST,
  REDIS_PORT:  18514,
  REDIS_USER: process.env.REDIS_USER || 'default',
  REDIS_AUTH: process.env.REDIS_AUTH,
};
