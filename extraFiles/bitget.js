const axios = require("axios");
const crypto = require("crypto");

// const API_KEY = "bg_c1e571ab0c9a775681a4b7f7a3396ec0";
// const API_SECRET = "21f4252da3ec81eb51d6adf0ead89b61e8bc5db552247c7440135016b49bc75c";
// const API_PASSPHRASE = "salman110";
const API_KEY = "bg_7ebcbb71a57f47b57668b7b7d08e2bf1";
const API_SECRET = "020f76f9fb9c1742d30dff7fdc43bd53994352333b959498dfbf33d10166b0ea";
const API_PASSPHRASE = "Alpha01Delta02";


const BASE_URL = "https://api.bitget.com";

// Helper to generate signed headers
function generateHeaders(method, requestPath, body = "") {
  const timestamp = Date.now().toString();
  const prehash = timestamp + method.toUpperCase() + requestPath + body;

  const signature = crypto
    .createHmac("sha256", API_SECRET)
    .update(prehash)
    .digest("base64");

  return {
    "ACCESS-KEY": API_KEY,
    "ACCESS-SIGN": signature,
    "ACCESS-TIMESTAMP": timestamp,
    "ACCESS-PASSPHRASE": API_PASSPHRASE,
    "Content-Type": "application/json",
    "locale": "en-US",
    // "paptrading": "1",
  };
}

// 1️⃣ Get USDT balance
async function getBalance() {
  const method = "GET";
  const path = "/api/spot/v1/account/assets";
  const headers = generateHeaders(method, path);

  console.log(headers);

  try {
    const response = await axios.get(`https://api.bitget.com/api/spot/v1/account/assets`, { headers });
    console.log("✅ Balance Response:", response.data);

    return response.data.data[0].available;
  } catch (err) {
    console.error("❌ Error fetching balance:", err.response?.data || err.message);
  }
}

// 2️⃣ Place BTCUSDT buy limit order
async function placeOrder() {
  const method = "POST";
  const path = "/api/v2/spot/trade/place-order";
  const bodyObj = {
    symbol: "BTCUSDT",
    side: "buy",
    orderType: "limit",
    force: "gtc",                       // Good Till Cancelled
    price: "63500",                     // Limit price
    // triggerPrice: "63000",              // Trigger (stop) price
    // tpslType: "tpsl",                   // Enable stop-limit type
    size: "0.001",                      // Amount in base (BTC)
    clientOid: "order-" + Date.now(),
    // triggerType:"fill_price",
    // planType:"profit_plant",
  };
  const body = JSON.stringify(bodyObj);
  const headers = generateHeaders(method, path, body);

  try {
    const response = await axios.post(BASE_URL + path, bodyObj, { headers });
    console.log("✅ Order Placed:", response.data);
  } catch (err) {
    console.error("❌ Error placing order:", err.response?.data || err.message);
  }
}

async function getBitgetMarketPrice(symbol) {
  try {
    const response = await axios.get(`https://api.bitget.com/api/v2/spot/market/tickers`, {
      params: { symbol },
    });
    console.log("✅ Market Price Response:", response.data);

    if (response.data?.code === "00000") {
      const price = response.data.data[0].lastPr; // Last traded price
      return price;
    } else {
      throw new Error(`Bitget API Error: ${response.data?.msg}`);
    }
  } catch (err) {
    console.error("Failed to fetch Bitget market price:", err.message);
    throw err;
  }
}

async function getOrderInfo(clientOid, symbol) {
 const orderInfoPath = "/api/v2/spot/trade/orderInfo";
const orderInfoUrl = `https://api.bitget.com${orderInfoPath}`;
const query = `symbol=${symbol}&clientOid=${clientOid}`;

// signature should be based on query string
const headers = generateHeaders("GET", `${orderInfoPath}?${query}`);

const orderInfoResponse = await axios.get(orderInfoUrl + `?${query}`, { headers });

const orderInfo = orderInfoResponse.data.data;
  if (orderInfoResponse.data.code === "00000") {
    console.log("✅ Order Info:", orderInfo);
    return orderInfo;
  } else {
    throw new Error(`Bitget API Error: ${orderInfoResponse.data.msg}`);
  }
}




async function cancelOrder(clientOid, symbol) {
  const method = "POST";
  const path = "/api/v2/spot/trade/cancel-order";

  const bodyObj = {
    symbol,
    clientOid,
  };

  const body = JSON.stringify(bodyObj);
  const headers = generateHeaders(method, path, body);
  console.log("Headers:", headers);

  try {
    const response = await axios.post(`${BASE_URL + path}`, bodyObj, {
      headers,
    });
    console.log("✅ Order Cancelled:", response.data);
    return response.data;
  } catch (err) {
    console.error("❌ Error cancelling order:", err.response?.data || err.message);
  }
}




// Run both
(async () => {
 
  // await placeOrder();
//  const marketPrice =  await getBitgetMarketPrice("BTCUSDT")
//  console.log("Market Price:", marketPrice);
  await getBalance();
  // await placeOrder();
  // await cancelOrder("order-1753248947963", "BTCUSDT");
  // await getOrderInfo("order-1753248947963", "BTCUSDT");
  // console.log("Order placed successfully!");
})();
