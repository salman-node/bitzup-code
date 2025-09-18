import * as dotenv from 'dotenv';
dotenv.config();

export default {
  port: 10007,
  saltworkFactor: 10,
  jwtsecret: process.env.JWT_SECRET || '12345-55555-09876-54321',
  jwtExp: '15d',
  BASE_URL:
    process.env.APP_ENV === 'development'
      ? 'http://localhost:4004'
      : 'http://192.46.213.147:4004',
  zoho_token: process.env.ZOHO_TOKEN,
  zepto_url: 'https://api.zeptomail.in/v1.1/email',
};