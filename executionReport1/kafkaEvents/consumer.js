const WebSocket = require("ws");
const { Kafka } = require("kafkajs");
const { raw_query, Get_Where_Universal_Data, Update_Universal_Data, updateTransactionAndBalances, Create_Universal_Data } = require("../db_query");
const { redisClient } = require('../config/redisConnection');
const wss = new WebSocket.Server({ port: 9011 });
let frontendClients = [];
const Big = require("big.js");

redisClient.connect((err) => {
  if (err) {
    console.error("Redis connection error:", err);
  }
  console.log("Redis client connected");
});

// Kafka client and consumer setup
const kafka = new Kafka({
  clientId: "binance-consumer",
  brokers: ["localhost:9092"],                 // Adjust your Kafka broker address
});

const consumer = kafka.consumer({ groupId: "binance.execution-group" });

// Connect the Kafka consumer
const connectKafka = async () => {
  await consumer.connect();
  await consumer.subscribe({ topic: "binance-execution-report", fromBeginning: true });
  await consumeMessages();
};

// Function to handle ping-pong mechanism
const startPingPong = () => {
  setInterval(() => {
    frontendClients.forEach((client) => {
      if (client.isAlive === false) {
        console.log(`Frontend client ${client.userId || "unknown"} timed out`);
        client.terminate(); // Forcefully close the connection
        frontendClients = frontendClients.filter((c) => c !== client); // Remove from active clients
      } else {
        client.isAlive = false;
        client.ping(); // Send ping to client
      }
    });
  }, 5000); // Ping interval
};

// Handle WebSocket connection with frontend clients
wss.on("connection", (ws) => {
  console.log("Frontend client connected");
  ws.isAlive = true; // Mark client as alive
  frontendClients.push(ws);

  ws.on("message", (message) => {
    if (message === "pong") {
      ws.isAlive = true;            //Mark client as alive on receiving pong
      return;
    }
    // 1045879
    // Handle other messages
    let data;
    if (typeof message === 'string') {
      data = JSON.parse(message);
      console.log(data);
    } else {
      data = message
    }
    if (data.user_id) {
      ws.userId = data.user_id; // Store user ID in WebSocket object
      console.log(`Frontend client ${ws.userId} connected`);
    }
  });

  ws.on("close", () => {
    console.log(`Frontend client ${ws.userId || "unknown"} disconnected`);
    frontendClients = frontendClients.filter((client) => client !== ws);
  });

  ws.on("error", (error) => {
    console.log(`Frontend client ${ws.userId || "unknown"} disconnected due to error`);
    frontendClients = frontendClients.filter((client) => client !== ws);
  });

  ws.on("pong", () => {
    // console.log(`Pong received from frontend client ${ws.userId || "unknown"}`);
    ws.isAlive = true; // Mark client as alive on receiving pong
  });
});

// Start ping-pong mechanism
startPingPong();

// Function to send messages to frontend clients
const sendMessageToClients = (report) => {
  frontendClients.forEach((client) => {
    if (client.userId === report.user_id) {
      client.send(JSON.stringify(report));
    }
  });
};

const processedOrders = new Set();

// Consume messages from Kafka and process them
const consumeMessages = async () => {
  await consumer.run({
    eachMessage: async ({ topic, message }) => {
      try {
        const data = JSON.parse(message.value.toString());
        console.log('NEW REPORT: ', data);
        const AccountName = data.account
        console.log('AccountName: ', AccountName);
        if (!processedOrders.has(data.I)) {
          processedOrders.add(data.I);

          if (topic === "binance-execution-report") {

            const userIdFromOrder = data.X === "CANCELED" ? data.C.split("-")[0] : data.c.split("-")[0];
            const orderPrice = data.X === "NEW" ? data.p : data.X === "CANCELED" ? data.P : new Big(data.Z).div(data.z).toFixed(8); // accurate division

            const reportData = {
              order_id: data.X === "CANCELED" ? data.C : data.c,
              base_quantity: data.q,
              quote_quantity: data.S === "BUY" ? data.Q : data.Z,
              order_price: orderPrice,
              type: data.S,
              order_type: data.o,
              stop_limit_price: data.P,
              oco_stop_limit_price: null,
              executed_base_quantity: data.z,
              executed_quote_quantity: data.Z,
              status: data.X,
              created_at: data.O,
            };
            console.log(1, data.t)
            let count = 0;
            if (data.t != -1) {
              const row_count = await raw_query(
                "SELECT COUNT(*) AS count FROM buy_sell_pro_limit_open WHERE trade_id = $1",
                [data.t],
                "shard"
              );

              console.log("row_count: ", row_count); // { count: '0' }

              let count = parseInt(row_count[0].count, 10);
              console.log("count: ", count);
            }
            console.log(2,count)
            if (count == 0) {
              const symbol = data.s;
              console.log(3)
              const pairInfo = await Get_Where_Universal_Data(
                "id,base_asset_id,quote_asset_id,current_price,pair_symbol",
                "crypto_pair",
                { pair_symbol: symbol }
              );
              console.log('pairInfo: ', pairInfo);
              const pairId = pairInfo[0].id;
              const base_asset_id = pairInfo[0].base_asset_id;
              const quote_asset_id = pairInfo[0].quote_asset_id;
              const current_price = new Big(pairInfo[0].current_price);
              const pair_symbol = pairInfo[0].pair_symbol

              const feeType = data.m == true ? "maker_fee" : "taker_fee";
              console.log(4)
              const userLevelInfo = await Get_Where_Universal_Data(
                "vip_level",
                "users",
                { user_id: userIdFromOrder }
              );
              const tradingLevel = userLevelInfo[0].vip_level;
              const feeColumn = tradingLevel;

              const pairFees = await raw_query(
                `SELECT ${feeType} AS trade_fee FROM vip_levels WHERE vip_level = $1`,
                [feeColumn]
              );
              console.log(5)
              const pair_fees_value = new Big(pairFees[0].trade_fee); // fee in percent, e.g., 0.1

              // Fees and net amount after fees
              const fees = data.S === "BUY"
                ? new Big(data.l).times(pair_fees_value).div(100).toFixed(8)
                : new Big(data.Y).times(pair_fees_value).div(100).toFixed(8);

              //get user bonus 
              const userBonus = await Get_Where_Universal_Data(
                "bonus_amount, valid_till, subscription_upto",
                "user_bonus",
                { user_id: userIdFromOrder }
              );
              console.log(6)
              const bonusAmount = new Big(userBonus?.[0]?.bonus_amount || "0");
              const validTill = userBonus?.[0]?.valid_till || null;
              const subscriptionUpto = userBonus?.[0]?.subscription_upto || null;
              const currentTime = new Date();

              // Initialize
              let base_amount_after_fees = new Big(0);
              let quote_amount_after_fees = new Big(0);
              let trade_bonus_fee = new Big(0);
              let trade_bonus_amount = new Big(0);

              let feetype = "full"; // full / half / none
              let effective_fee = new Big(fees); // default full

              // Determine fee type based on subscription and bonus logic
              if (subscriptionUpto && new Date(subscriptionUpto) > currentTime) {
                // Subscription active — no fee
                feetype = "none";
                effective_fee = new Big(0);
                console.log(`Subscription active for user ${userIdFromOrder}, fee waived.`);
              } else if (validTill && new Date(validTill) > currentTime) {
                // Bonus time — 50% fee
                feetype = "half";
                effective_fee = new Big(fees).div(2);
                console.log(`Bonus active for user ${userIdFromOrder}, 50% fee applicable.`);
              } else {
                console.log(`No active bonus/subscription for user ${userIdFromOrder}, full fee applied.`);
              }

              // Apply logic based on feeType
              if (feetype === "none") {
                base_amount_after_fees = data.S === "BUY" ? new Big(data.l) : "0";
                quote_amount_after_fees = data.S === "SELL" ? new Big(data.Y) : "0";
              } else if (feetype === "half") {
                trade_bonus_fee = new Big(fees).div(2);
                if (bonusAmount.gte(trade_bonus_fee)) {
                  if (data.S === "BUY") {
                    base_amount_after_fees = new Big(data.l).minus(trade_bonus_fee);
                    trade_bonus_amount = trade_bonus_fee.times(current_price);
                  } else {
                    quote_amount_after_fees = new Big(data.Y).minus(trade_bonus_fee);
                    trade_bonus_amount = trade_bonus_fee;
                  }

                  const updated_bonus = bonusAmount.minus(trade_bonus_amount);
                  await Update_Universal_Data(
                    'user_bonus',
                    { bonus_amount: updated_bonus.toString() },
                    { user_id: userIdFromOrder }
                  );
                  console.log(`Bonus applied: ${trade_bonus_amount.toFixed(8)} for user ${userIdFromOrder}, remaining bonus: ${updated_bonus.toFixed(8)}`);
                } else {
                  console.log(`Bonus not applied: insufficient bonus (${bonusAmount.toFixed(8)} < ${trade_bonus_fee.toFixed(8)})`);
                  effective_fee = new Big(fees); // Use full fee if bonus is insufficient
                  base_amount_after_fees = data.S === "BUY"
                    ? new Big(data.l).minus(effective_fee)
                    : "0";
                  quote_amount_after_fees = data.S === "SELL"
                    ? new Big(data.Y).minus(effective_fee)
                    : "0";
                }
              } else {
                // Full fee
                base_amount_after_fees = data.S === "BUY"
                  ? new Big(data.l).minus(effective_fee)
                  : "0";
                quote_amount_after_fees = data.S === "SELL"
                  ? new Big(data.Y).minus(effective_fee)
                  : "0";
              }

              console.log(7)
              let total_fees = new Big(0);

              if (feetype === "none") {
                total_fees = "0";
              } else if (feetype === "half" && bonusAmount.gte(trade_bonus_fee)) {
                total_fees = data.S === "BUY"
                  ? new Big(data.z).times(pair_fees_value).div(100).div(2)
                  : new Big(data.Z).times(pair_fees_value).div(100).div(2);
              } else {
                total_fees = data.S === "BUY"
                  ? new Big(data.z).times(pair_fees_value).div(100)
                  : new Big(data.Z).times(pair_fees_value).div(100);
              }

              if (data.X === "NEW") {
                await redisClient.incr(`OpenOrderCount:${AccountName}:${pairId}`);
                const report = {
                  status: "1",
                  user_id: userIdFromOrder,
                  message: `New ${data.o} Order Placed , Order Type: ${data.o}, Order Price: ${data.p}, Order Quantity: ${data.q}, Order Id: ${data.c}`,
                  data: reportData,
                };
                sendMessageToClients(report);
              }
              console.log(8)
              if (data.X === "PARTIALLY_FILLED") {

                const report = {
                  status: "2",
                  user_id: userIdFromOrder,
                  message: `Order Partially Filled at ${data.l}, Order Id: ${data.c} , Filled Quantity: ${data.z}`,
                  data: reportData,
                };
                sendMessageToClients(report);

                const dataY = Big(data.Y);
                const datal = Big(data.l);

                if (data.S === "BUY") {

                  if (data.o === "MARKET") {

                    await updateTransactionAndBalances(
                      {
                        userId: userIdFromOrder,
                        assetId: base_asset_id,
                        amount: base_amount_after_fees,
                        orderId: data.c,
                        pairId: pairId,
                        tradeSide: "Buy",
                        type: "Cr",
                        description: JSON.stringify(`${data.S} Market Order, ${pair_symbol}, ${base_amount_after_fees.toString()} ${base_asset_id}`)
                      },
                      {
                        userId: userIdFromOrder,
                        currencyId: base_asset_id,
                        currentBalanceChange: base_amount_after_fees,
                        mainBalanceChange: base_amount_after_fees,
                        lockedBalanceChange: 0
                      },
                      {
                        userId: userIdFromOrder,
                        currencyId: quote_asset_id,
                        mainBalanceChange: dataY.neg().toString(),
                        currentBalanceChange: 0,
                        lockedBalanceChange: dataY.neg().toString()
                      }
                    );
                  }
                  if (data.o === "LIMIT" || data.o === "TAKE_PROFIT_LIMIT" || data.o === "STOP_LOSS_LIMIT") {

                    await updateTransactionAndBalances(
                      {
                        userId: userIdFromOrder,
                        assetId: base_asset_id,
                        amount: base_amount_after_fees,
                        orderId: data.c,
                        pairId: pairId,
                        tradeSide: "Buy",
                        type: "Cr",
                        description: JSON.stringify(`${data.S} Limit Order, ${pair_symbol}, ${base_amount_after_fees.toString()} ${base_asset_id}`)
                      },
                      {
                        userId: userIdFromOrder,
                        currencyId: base_asset_id,
                        mainBalanceChange: base_amount_after_fees,
                        currentBalanceChange: base_amount_after_fees,
                        lockedBalanceChange: 0
                      },
                      {
                        userId: userIdFromOrder,
                        currencyId: quote_asset_id,
                        mainBalanceChange: dataY.neg().toString(),
                        lockedBalanceChange: dataY.neg().toString(),
                        currentBalanceChange: 0,
                      }
                    )

                  }

                }
                if (data.S === "SELL") {


                  await updateTransactionAndBalances(
                    {
                      userId: userIdFromOrder,
                      assetId: quote_asset_id,
                      amount: quote_amount_after_fees,
                      orderId: data.c,
                      pairId: pairId,
                      tradeSide: "Sell",
                      type: "Cr",
                      description: JSON.stringify(`${data.S} Trade, ${pair_symbol}, ${quote_amount_after_fees.toString()} ${quote_asset_id}`)
                    },
                    {
                      userId: userIdFromOrder,
                      currencyId: base_asset_id,
                      mainBalanceChange: datal.neg().toString(),
                      lockedBalanceChange: datal.neg().toString(),
                      currentBalanceChange: 0,
                    },
                    {
                      userId: userIdFromOrder,
                      currencyId: quote_asset_id,
                      mainBalanceChange: quote_amount_after_fees,
                      currentBalanceChange: quote_amount_after_fees,
                      lockedBalanceChange: 0
                    }
                  )
                }
              }

              if (data.X === "FILLED") {
                await redisClient.decr(`OpenOrderCount:${AccountName}:${pairId}`);
                const report = {
                  status: "3",
                  user_id: userIdFromOrder,
                  message: `Order Executed at ${data.l}, Order Id: ${data.c} , Filled Quantity: ${data.z}`,
                  data: reportData,
                };
                sendMessageToClients(report);

                const orderValue = Big(data.q).times(data.p);
                const executedValue = Big(data.z).times(data.p);
                const dataY = Big(data.Y);
                const baseAmountAfterFees = Big(base_amount_after_fees);
                const quoteAmountAfterFees = Big(quote_amount_after_fees);

                if (data.S === "BUY") {

                  if (data.o === "MARKET") {

                    const diff = data.Q ? Big(data.Q).minus(data.Z) : Big(0);
                    console.log('diff TRANSACTION PENDING1:', diff.toString());

                    const optionalTx = (diff.gt(0) || diff.lt(0)) ? {
                      userId: userIdFromOrder,
                      assetId: quote_asset_id,
                      amount: diff,
                      orderId: data.c,
                      pairId: pairId,
                      tradeSide: "Buy",
                      type: "Cr"
                      , description: JSON.stringify(`${data.S} Market Order diff, ${pair_symbol}, ${diff.toString()} ${quote_asset_id}`)
                    } : null;

                    await updateTransactionAndBalances(
                      {
                        userId: userIdFromOrder,
                        assetId: base_asset_id,
                        amount: baseAmountAfterFees,
                        orderId: data.c,
                        pairId: pairId,
                        tradeSide: "Buy",
                        type: "Cr",
                        description: JSON.stringify(`${data.S} Market Order, ${pair_symbol}, ${baseAmountAfterFees.toString()} ${base_asset_id}`)
                      },
                      {
                        userId: userIdFromOrder,
                        currencyId: base_asset_id,
                        mainBalanceChange: baseAmountAfterFees.toString(),
                        currentBalanceChange: baseAmountAfterFees.toString(),
                        lockedBalanceChange: "0",
                      },
                      {
                        userId: userIdFromOrder,
                        currencyId: quote_asset_id,
                        mainBalanceChange: dataY.neg().toString(),
                        currentBalanceChange: diff.toString(),
                        lockedBalanceChange: dataY.plus(diff).neg().toString(),
                      },
                      optionalTx
                    )
                  }
                  if (data.o === "LIMIT" || data.o === "TAKE_PROFIT_LIMIT" || data.o === "STOP_LOSS_LIMIT") {

                    const diff = orderValue.minus(executedValue);

                    console.log('diff TRANSACTION PENDING: ', diff.toString());

                    const optionalTx = (diff.gt(0) || diff.lt(0)) ? {
                      userId: userIdFromOrder,
                      assetId: quote_asset_id,
                      amount: diff.toString(),
                      orderId: data.c,
                      pairId: pairId,
                      tradeSide: "Buy",
                      type: "Cr",
                      description: JSON.stringify(`${data.S} Limit Order diff, ${pair_symbol}, ${diff.toString()} ${quote_asset_id}`)
                    } : null;

                    await updateTransactionAndBalances(
                      {
                        userId: userIdFromOrder,
                        assetId: base_asset_id,
                        amount: baseAmountAfterFees,
                        orderId: data.c,
                        pairId: pairId,
                        tradeSide: "Buy",
                        type: "Cr",
                        description: JSON.stringify(`${data.S} Limit Order, ${pair_symbol}, ${baseAmountAfterFees.toString()} ${base_asset_id}`)
                      },
                      {
                        userId: userIdFromOrder,
                        currencyId: base_asset_id,
                        mainBalanceChange: baseAmountAfterFees.toString(),
                        currentBalanceChange: baseAmountAfterFees.toString(),
                        lockedBalanceChange: "0",
                      },
                      {
                        userId: userIdFromOrder,
                        currencyId: quote_asset_id,
                        mainBalanceChange: dataY.neg().toString(),
                        lockedBalanceChange: dataY.plus(diff).neg().toString(),
                        currentBalanceChange: diff.toString(),
                      },
                      optionalTx
                    )


                  }
                }

                if (data.S === "SELL") {

                  await updateTransactionAndBalances(
                    {
                      userId: userIdFromOrder,
                      assetId: quote_asset_id,
                      amount: quoteAmountAfterFees,
                      orderId: data.c,
                      pairId: pairId,
                      tradeSide: "Sell",
                      type: "Cr",
                      description: JSON.stringify(`${data.S} Trade, ${pair_symbol}, ${quoteAmountAfterFees.toString()} ${quote_asset_id}`)
                    },
                    {
                      userId: userIdFromOrder,
                      currencyId: base_asset_id,
                      mainBalanceChange: Big(data.l).neg().toString(),
                      lockedBalanceChange: Big(data.l).neg().toString(),
                      currentBalanceChange: "0",
                    },
                    {
                      userId: userIdFromOrder,
                      currencyId: quote_asset_id,
                      mainBalanceChange: quoteAmountAfterFees.toString(),
                      currentBalanceChange: quoteAmountAfterFees.toString(),
                      lockedBalanceChange: "0",
                    }
                  )
                }
              }

              if (data.X === "CANCELED") {
                await redisClient.decr(`OpenOrderCount:${AccountName}:${pairId}`);
                const report = {
                  status: "4",
                  user_id: userIdFromOrder,
                  message: `Cancelled ${data.o} Order Placed, Order Id: ${data.c}`,
                  data: reportData,
                };
                sendMessageToClients(report);

                const remainingBase = Big(data.q || 0).minus(Big(data.z || 0));
                const remainingQuote = remainingBase.times(data.p || 0);
                console.log('Remaining Quote: ', remainingQuote.toString());
                if (data.S === "BUY") {
                  console.log('before in transaction buy Quote: ', remainingQuote.toString());
                  await updateTransactionAndBalances(
                    {
                      userId: userIdFromOrder,
                      assetId: quote_asset_id,
                      amount: remainingQuote.toString(),
                      orderId: data.C,
                      pairId: pairId,
                      tradeSide: "Buy",
                      type: "Cr",
                      description: JSON.stringify(`${data.S} Cancelled Order, ${pair_symbol}, ${base_amount_after_fees.toString()} ${base_asset_id}`)
                    },
                    {
                      userId: userIdFromOrder,
                      currencyId: quote_asset_id,
                      mainBalanceChange: 0,
                      currentBalanceChange: remainingQuote.toString(),
                      lockedBalanceChange: remainingQuote.neg().toString(),
                    },
                    {
                      userId: userIdFromOrder,
                      currencyId: base_asset_id,
                      mainBalanceChange: 0,
                      currentBalanceChange: "0",
                      lockedBalanceChange: 0,
                    }
                  );
                }
                if (data.S === "SELL") {
                  // const remainingBase = Big(data.q || 0).minus(Big(data.z || 0));
                  await updateTransactionAndBalances(
                    {
                      userId: userIdFromOrder,
                      assetId: base_asset_id,
                      amount: remainingBase.toString(),
                      orderId: data.C,
                      pairId: pairId,
                      tradeSide: "Sell",
                      type: "Cr",
                      description: JSON.stringify(`${data.S} Cancelled Order, ${pair_symbol}, ${quote_amount_after_fees.toString()} ${quote_asset_id}`)
                    },
                    {
                      userId: userIdFromOrder,
                      currencyId: base_asset_id,
                      mainBalanceChange: 0,
                      lockedBalanceChange: remainingBase.neg().toString(),
                      currentBalanceChange: remainingBase.toString(),
                    },
                    {
                      userId: userIdFromOrder,
                      currencyId: quote_asset_id,
                      mainBalanceChange: 0,
                      currentBalanceChange: 0,
                      lockedBalanceChange: "0",
                    }
                  );
                }
                console.log('Updating buy_sell_pro_limit_open status to CANCELLED');
                await Update_Universal_Data(
                  'buy_sell_pro_limit_open',
                  {
                    status: "CANCELLED",
                    date_time: Date.now(),
                    cancelled_date_time: Date.now(),
                  }, {
                  order_id: data.C
                },
                  'shard'
                )
                console.log('buy_sell_pro_limit_open status updated to CANCELLED');
              }

              if (data.X === "FILLED" || data.X === "PARTIALLY_FILLED" || data.X === "TRADE") {
                const filterQuery = { order_id: data.c };

                const baseQty = new Big(data.q || 0);
                const quoteQty = new Big(data.S === "BUY" ? data.Q : data.Z || 0);
                const execBaseQty = new Big(data.z || 0);
                const execQuoteQty = new Big(data.Z || 0);
                const orderPrice = execBaseQty.gt(0) ? execQuoteQty.div(execBaseQty).toFixed(8) : "0.00000000";

                const updatedData = {
                  status: data.X,
                  base_quantity: baseQty.toString(),
                  quote_quantity: quoteQty.toString(),
                  order_price: orderPrice,
                  executed_base_quantity: execBaseQty.toString(),
                  executed_quote_quantity: execQuoteQty.toString(),
                  stop_limit_price: data.P,
                  final_amount: (data.S === "BUY" ? new Big(base_amount_after_fees) : new Big(quote_amount_after_fees)).toString(),
                  order_id: data.c,
                  trade_id: data.t,
                  api_order_id: data.I,
                  order_type: data.o,
                  buy_sell_fees: total_fees.toString(),
                  fee_currency: data.S === "BUY" ? base_asset_id : quote_asset_id,
                  response: JSON.stringify(data),
                  date_time: data.T,
                  response_time: data.E
                };

                // Check if new API order id is greater
                const api_order_id = await Get_Where_Universal_Data("api_order_id", "buy_sell_pro_limit_open", { order_id: data.c }, 'shard');

                if (api_order_id.length > 0 && new Big(api_order_id[0].api_order_id || 0).lt(data.I)) {
                  await Update_Universal_Data("buy_sell_pro_limit_open", updatedData, filterQuery, 'shard');

                  await Create_Universal_Data('trade_fee', {
                    order_id: data.c,
                    user_id: userIdFromOrder,
                    pair_id: parseInt(pairId),
                    currency_id: data.S === "BUY" ? base_asset_id : quote_asset_id,
                    amount: (data.S === "BUY" ? new Big(data.l) : new Big(data.Y)).toString(),
                    fee: new Big(fees).toString(),
                  });
                }
                await raw_query(
                  `INSERT INTO user_trade_volume (user_id, volume)
   VALUES ($1, $2)
   ON CONFLICT (user_id) 
   DO UPDATE SET volume = user_trade_volume.volume + EXCLUDED.volume`,
                  [userIdFromOrder, quoteQty.toString()]
                );

                if (trade_bonus_amount.gt(0)) {
                  await Create_Universal_Data('user_bonus_history', {
                    user_id: userIdFromOrder,
                    amount: trade_bonus_amount.toString(),
                    type: "Dr",
                    description: JSON.stringify(`${data.S} Trade,${pair_symbol},${quoteQty.toString()} USDT`)
                  })
                }
              }
              // Always create a record in buy_sell_pro_in_order
              await Create_Universal_Data('buy_sell_pro_in_order', {
                pair_id: pairId,
                status: data.X,
                user_id: userIdFromOrder,
                type: data.S,
                base_quantity: new Big(data.q || 0).toString(),
                quote_quantity: new Big(data.S === "BUY" ? data.Q : data.Z || 0).toString(),
                order_price: "0.0",
                executed_base_quantity: new Big(data.z || 0).toString(),
                executed_quote_quantity: new Big(data.Z || 0).toString(),
                stop_limit_price: data.P,
                executed_base_after_fees: new Big(base_amount_after_fees).toString(),
                executed_quote_after_fees: new Big(quote_amount_after_fees).toString(),
                order_id: data.X === "CANCELED" ? data.C : data.c,
                trade_id: data.t,
                api_order_id: data.I,
                order_type: data.o,
                buy_sell_fees: new Big(total_fees).toString(),
                date_time: data.T,
                api: 'order consumer report'
              },
                'shard');
            }
          };
        }
      } catch (e) {
        console.log('Error in consumer: ', e)
      }
    },
  });
};

connectKafka();




