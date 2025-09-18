const { RestClientV2 } = require('bitget-api');

const API_KEY = "bg_7ebcbb71a57f47b57668b7b7d08e2bf1";
const API_SECRET = "020f76f9fb9c1742d30dff7fdc43bd53994352333b959498dfbf33d10166b0ea";
const API_PASSPHRASE = "Alpha01Delta02";

const client = new RestClientV2({
  apiKey: API_KEY,
  apiSecret: API_SECRET,
  apiPass: API_PASSPHRASE,
  // For testnet, use paptrading header automatically via sdk options or env
});


(async () => {
  try {
    const resp = await client.placeOrder({
      symbol: 'TRXUSDT',         // no '_SPBL'
      side: 'buy',               // or 'sell'
      orderType: 'limit',        // 'market' also supported
      force: 'gtc',              // required for limit orders
      price: '0.1120',           // use correct scale
      size: '5',                 // base-coin amount
      clientOid: `order-${Date.now()}`
    });
    console.log('✅ Order successful:', resp);
  } catch (e) {
    console.error('❌ Order failed:', e);
  }
})();
