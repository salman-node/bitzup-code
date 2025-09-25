const WebSocket = require("ws");
const crypto = require("crypto");
const { Kafka } = require("kafkajs");

// Bitget API Credentials
const WS_URL = "wss://ws.bitget.com/spot/v1/stream";
const API_KEY = "bg_7ebcbb71a57f47b57668b7b7d08e2bf1";
const API_SECRET = "020f76f9fb9c1742d30dff7fdc43bd53994352333b959498dfbf33d10166b0ea";
const PASSPHRASE = "Alpha01Delta02";

// Kafka Setup
const kafka = new Kafka({
  clientId: "bitget-producer",
  brokers: ["localhost:9092"],
});
const producer = kafka.producer();
const KAFKA_TOPIC = "bitget-execution-report";

// State
let ws = null;
let pingInterval = null;
let pongTimeout = null;

// Connect to Kafka
async function connectKafka() {
  await producer.connect();
  console.log("✅ Kafka connected");
}

// Connect to Bitget WebSocket
function connect() {
  ws = new WebSocket(WS_URL);

  ws.on("open", () => {
    console.log("✅ Connected to Bitget");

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
        sign,
      }],
    };

    ws.send(JSON.stringify(loginMsg));
  });

  ws.on("message", async (data) => {
    if (data.toString() === "pong") {
      console.log("✅ Pong received");
      resetPongTimeout();
      return;
    }

    const msg = JSON.parse(data);

    if (msg.event === "login" && msg.code === 0) {
      console.log("✅ Login success");

      const subMsg = {
        op: "subscribe",
        args: [{
          instType: "spbl",
          channel: "orders",
          instId: "default",
        }],
      };

      ws.send(JSON.stringify(subMsg));
      startPing();
    }

    if (msg.arg?.channel === "orders" && msg.data) {
      const rawOrder = msg.data[0];
      console.log("📥 Raw Bitget order:", JSON.stringify(rawOrder, null, 2));

      const converted = convertBitgetToBinanceFormat(rawOrder);
      console.log("📥 Converted order:", JSON.stringify(converted, null, 2));

      await sendToKafka(KAFKA_TOPIC, converted);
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

// Ping/Pong handling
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
  }, 30000);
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
    ws.terminate();
    ws = null;
  }
  clearInterval(pingInterval);
  clearTimeout(pongTimeout);

  setTimeout(() => {
    console.log("🔁 Reconnecting...");
    connect();
  }, 5000);
}

// Kafka sender
async function sendToKafka(topic, message) {
  try {
    await producer.send({
      topic,
      key: JSON.stringify(message.c), // client order ID
      messages: [{ value: JSON.stringify(message) }],
    });
    console.log(`📤 Sent to Kafka topic ${topic}: ${message.i} | Trade ID: ${message.t}`);
  } catch (error) {
    console.error(`❌ Kafka send error:`, error);
  }
}

// Bitget to Binance format converter
function convertBitgetToBinanceFormat(bitgetOrder) {
  return {
    e: "executionReport",
    E: bitgetOrder.uTime || Date.now(),
    s: bitgetOrder.instId.replace("_SPBL", ""),
    c: bitgetOrder.clOrdId || "",
    S: bitgetOrder.side?.toUpperCase(),
    o: bitgetOrder.ordType?.toUpperCase(),
    f: bitgetOrder.force?.toUpperCase() || "GTC",
    q: bitgetOrder.sz || "0",
    p: bitgetOrder.avgPx || "0",
    P: "0.00000000",
    F: "0.00000000",
    g: -1,
    C: "",
    x: getExecType(bitgetOrder.status),
    X: getOrderStatus(bitgetOrder.status),
    r: "NONE",
    i: bitgetOrder.ordId,
    l: bitgetOrder.fillSz || "0",
    z: bitgetOrder.accFillSz || "0",
    L: bitgetOrder.fillPx || "0",
    n: (bitgetOrder.fillFee || "0").replace("-", ""),
    N: bitgetOrder.fillFeeCcy || null,
    T: bitgetOrder.fillTime || bitgetOrder.uTime || Date.now(),
    t: bitgetOrder.tradeId || -1,
    v: null,
    I: bitgetOrder.tradeId || Date.now(),
    w: bitgetOrder.status !== "full-fill",
    m: false,
    M: false,
    O: bitgetOrder.cTime || Date.now(),
    Z:  (parseFloat(bitgetOrder.accFillSz) * parseFloat(bitgetOrder.avgPx)).toFixed(8) || "0",
    Y: bitgetOrder.fillPx && bitgetOrder.fillSz
      ? (parseFloat(bitgetOrder.fillPx) * parseFloat(bitgetOrder.fillSz)).toFixed(8)
      : "0",
    Q: bitgetOrder.notional || "0",
    W: bitgetOrder.uTime || Date.now(),
    V: "NONE",
  };
}

function getExecType(status) {
  console.log("Bitget order status:", status);
  switch (status) {
    case "live": return "NEW";
    case "partial-fill": return "PARTIALLY_FILLED";
    case "full-fill": return "FILLED";
    case "cancelled": return "CANCELED";
    case "rejected": return "REJECTED";
    default: return "NEW";
  }
}

function getOrderStatus(status) {
  return getExecType(status);
}

// Boot everything
(async () => {
  await connectKafka();
  connect();
})();
