const WebSocket = require("ws");
const crypto = require("crypto");

const WS_URL = "wss://ws.bitget.com/spot/v1/stream";


const API_KEY = "bg_7ebcbb71a57f47b57668b7b7d08e2bf1";
const API_SECRET = "020f76f9fb9c1742d30dff7fdc43bd53994352333b959498dfbf33d10166b0ea";
const PASSPHRASE = "Alpha01Delta02";

let ws = null;
let pingInterval = null;
let pongTimeout = null;

function connect() {
  ws = new WebSocket(WS_URL);

  ws.on("open", () => {
    console.log("✅ Connected");

    // Login
    const timestamp = Date.now().toString();
    const signStr = timestamp + "GET" + "/user/verify";
    const sign = crypto.createHmac("sha256", API_SECRET).update(signStr).digest("base64");

    const loginMsg = {
      op: "login",
      args: [{
        apiKey: API_KEY,
        passphrase: PASSPHRASE,
        timestamp,
        sign
      }]
    };

    ws.send(JSON.stringify(loginMsg));
  });

  ws.on("message", (data) => {
    if (data.toString() === "pong") {
      console.log("✅ Pong received");
      resetPongTimeout();
      return;
    }
    const msg = JSON.parse(data);

    if (msg.event === "login" && msg.code === 0) {
      console.log("✅ Login success");

      // Subscribe to private channel after login
      const subMsg = {
        op: "subscribe",
        args: [{
          instType: "spbl",
          channel: "orders",
          instId: "default"
        }]
      };
      ws.send(JSON.stringify(subMsg));

      // Start ping cycle
      startPing();
    }

    if (msg.arg?.channel === "orders") {
      console.log("📥 Order update:", JSON.stringify(msg.data, null, 2));
     if(msg.data){ const data = convertBitgetToBinanceFormat(msg.data[0])
      console.log("📥 Converted order:", JSON.stringify(data, null, 2));}
    }
  });

  ws.on("error", (err) => {
    console.error("❌ WebSocket error:", err.message);
    reconnect();
  });

  ws.on("close", () => {
    console.log("❌ WebSocket closed");
    reconnect();
  });
}

function startPing() {
  clearInterval(pingInterval);
  clearTimeout(pongTimeout);

  pingInterval = setInterval(() => {
    if (ws && ws.readyState === WebSocket.OPEN) {
      console.log("📤 Sending ping");
      ws.send("ping");

      pongTimeout = setTimeout(() => {
        console.error("❌ No pong in 30s, reconnecting...");
        reconnect();
      }, 30000);
    }
  }, 30000); // every 30 seconds
}

function resetPongTimeout() {
  if (pongTimeout) {
    clearTimeout(pongTimeout);
    pongTimeout = null;
  }
}

function reconnect() {
  if (ws) {
    ws.removeAllListeners();
    ws.terminate(); // force close
    ws = null;
  }
  clearInterval(pingInterval);
  clearTimeout(pongTimeout);

  setTimeout(() => {
    console.log("🔁 Reconnecting...");
    connect();
  }, 5000);
}

function convertBitgetToBinanceFormat(bitgetOrder) {
  return {
    e: "executionReport", // Event type
    E: bitgetOrder.uTime || Date.now(), // Event time
    s: bitgetOrder.instId.replace('_SPBL', ''), // Symbol, e.g., "TRXUSDT"
    c: bitgetOrder.clOrdId || "", // Client Order ID
    S: bitgetOrder.side?.toUpperCase(), // BUY or SELL
    o: bitgetOrder.ordType?.toUpperCase(), // LIMIT, MARKET, etc.
    f: bitgetOrder.force?.toUpperCase() || "GTC", // Time in force
    q: bitgetOrder.sz || "0", // Order quantity
    p: bitgetOrder.px || "0", // Order price
    P: "0.00000000", // Stop price
    F: "0.00000000", // Iceberg quantity
    g: -1,
    C: "", // Original client order ID
    x: getExecType(bitgetOrder.status), // Execution type: NEW, PARTIALLY_FILLED, FILLED, etc.
    X: getOrderStatus(bitgetOrder.status), // Order status
    r: "NONE", // Reject reason
    i: bitgetOrder.ordId, // Order ID
    l: bitgetOrder.fillSz || "0", // Last executed quantity
    z: bitgetOrder.accFillSz || "0", // Cumulative filled quantity
    L: bitgetOrder.fillPx || "0", // Last executed price
    n: (bitgetOrder.fillFee || "0").replace("-", ""), // Commission
    N: bitgetOrder.fillFeeCcy || null, // Commission asset
    T: bitgetOrder.fillTime || bitgetOrder.uTime || Date.now(), // Transaction time
    t: bitgetOrder.tradeId || -1, // Trade ID
    v: null,
    I: bitgetOrder.tradeId || Date.now(), // Execution ID
    w: bitgetOrder.status !== "full-fill", // Is on order book?
    m: false,
    M: false,
    O: bitgetOrder.cTime || Date.now(), // Order creation time
    Z: bitgetOrder.notional || "0", // Cumulative quote asset
    Y: bitgetOrder.fillPx && bitgetOrder.fillSz
      ? (parseFloat(bitgetOrder.fillPx) * parseFloat(bitgetOrder.fillSz)).toString()
      : "0", // Last quote transacted
    Q: bitgetOrder.notional || "0", // Quote order quantity
    W: bitgetOrder.uTime || Date.now(), // Working time
    V: "NONE",
  };
}

function getExecType(status) {
  switch (status) {
    case "live":
      return "NEW";
    case "partial-fill":
      return "PARTIALLY_FILLED";
    case "full-fill":
      return "FILLED";
    case "canceled":
      return "CANCELED";
    case "rejected":
      return "REJECTED";
    default:
      return "NEW";
  }
}

function getOrderStatus(status) {
  return getExecType(status); // Binance uses same values for `x` and `X`
}


connect();
