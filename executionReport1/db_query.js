const {globalDb,shardDb} = require('./db_connection');

// ... (rest of the code remains the same)

const Create_Universal_Data = async function (
  database_table_name,
  obJdata,
  db = "global"
) {
  const abkey = Object.keys(obJdata);
  const abvalue = Object.values(obJdata);

  // Generate placeholders: $1, $2, $3 ...
  const placeholders = abvalue.map((_, i) => `$${i + 1}`).join(",");

  const sql = `INSERT INTO ${database_table_name} (${abkey.join(",")}) VALUES (${placeholders}) RETURNING *`;

  const connection = db === "global" ? globalDb : shardDb;

  try {
    const result = await connection.query(sql, abvalue);
    return result.rows[0]; // return inserted row
  } catch (err) {
    console.error("❌ Error in Create_Universal_Data:", err);
    throw err;
  }
};


const raw_query = async function (query, values, db = 'global') {
  try {
    return await new Promise((resolve, reject) => {
      const connection = (db === 'global') ? globalDb : shardDb;
      connection.connect((err) => {
        if (err) throw err;
        connection.query(query, values, (err, result) => {
          if (err) throw err;
          resolve(result.rows);
        });
      });
    });
  } catch (err) {
    console.log(err);
    throw err;
  }
};

const updateOrInsertBalances = async function ({
  userId,
  currencyId,
  mainBalanceChange = 0,
  currentBalanceChange = 0,
  lockedBalanceChange = 0,
}) {
  return await new Promise((resolve, reject) => {
    const updateSql = `
      UPDATE balances 
      SET main_balance = main_balance + ?, 
          current_balance = current_balance + ?, 
          locked_balance = locked_balance + ? 
      WHERE user_id = ? AND currency_id = ?`;

    const updateValues = [
      mainBalanceChange,
      currentBalanceChange,
      lockedBalanceChange,
      userId,
      currencyId,
    ];

    connection.query(updateSql, updateValues, (err, result) => {
      if (err) return reject(err);

      if (result.affectedRows > 0) {
        // Rows were updated
        resolve(result);
      } else {
        // No rows updated, insert a new row
        const insertSql = `
          INSERT INTO balances 
          (user_id, currency_id, main_balance, current_balance, locked_balance) 
          VALUES (?, ?, ?, ?, ?)`;

        const insertValues = [
          userId,
          currencyId,
          mainBalanceChange,
          currentBalanceChange,
          lockedBalanceChange,
        ];

        connection.query(insertSql, insertValues, (err, result) => {
          if (err) return reject(err);
          resolve(result);
        });
      }
    });
  });
};


const updateBalances = async function (baseData, quoteData, db = "shard") {
  const client = (db === "global" ? globalDb : shardDb);
  const Big = require("big.js");

  try {
    await client.query("BEGIN");

    const baseQuery = `
      INSERT INTO balances (user_id, currency_id, main_balance, current_balance, locked_balance)
      VALUES ($1, $2, $3, $4, $5)
      ON CONFLICT (user_id, currency_id) DO UPDATE SET
        main_balance = balances.main_balance + EXCLUDED.main_balance,
        current_balance = balances.current_balance + EXCLUDED.current_balance,
        locked_balance = balances.locked_balance + EXCLUDED.locked_balance
    `;

    // Base asset update
    await client.query(baseQuery, [
      baseData.userId,
      baseData.currencyId,
      baseData.mainBalanceChange,
      baseData.currentBalanceChange,
      baseData.lockedBalanceChange
    ]);

    // Quote asset update
    await client.query(baseQuery, [
      quoteData.userId,
      quoteData.currencyId,
      quoteData.mainBalanceChange,
      quoteData.currentBalanceChange,
      quoteData.lockedBalanceChange
    ]);

    await client.query("COMMIT");
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("Transaction failed in updateBalances:", err);
    throw err;
  }
};


const updateTransaction = async function ({
  userId,
  assetId,
  amount,
  orderId,
  pairId,
  tradeSide,
  type,
  db = "shard"
}) {
  const client = (db === "global" ? globalDb : shardDb);
  const Big = require("big.js");

  try {
    await client.query("BEGIN");

    // Step 1: Lock row with FOR UPDATE
    const { rows } = await client.query(
      `SELECT current_balance 
       FROM balances 
       WHERE user_id = $1 AND currency_id = $2 
       FOR UPDATE`,
      [userId, assetId]
    );

    const current = new Big(rows?.[0]?.current_balance || "0");
    let closing;

    if (type === "Cr") {
      closing = current.plus(amount);
    } else if (type === "Dr") {
      closing = current.minus(amount);
    } else {
      throw new Error("Invalid type: must be 'Cr' or 'Dr'");
    }

    // Step 2: Insert into users_transactions
    await client.query(
      `INSERT INTO users_transactions 
         (user_id, coin_id, amount, opening, closing, order_id, type, remarks, description) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
      [
        userId,
        assetId,
        amount.toString(),
        current.toString(),
        closing.toString(),
        orderId,
        type,
        tradeSide,
        JSON.stringify({
          type: `Trade ${tradeSide}`,
          pair_id: pairId,
          volume: amount.abs().toString()
        })
      ]
    );

    // Step 3: Commit
    await client.query("COMMIT");

    console.log(`[✅ COMMITTED] ${tradeSide} ${type} ${amount.toString()} for ${assetId}`);
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("Transaction failed in updateTransaction:", err);
    throw err;
  }
};


const Big = require("big.js");


const updateTransactionAndBalances = async function (
  transactionData,
  balanceData1,
  balanceData2,
  optionalTransactionData = null,
  db = "shard"
) {
  const client = db === "global" ? globalDb : shardDb;

  try {
    await client.query("BEGIN");

    // 🔹 Step 1: Lock primary balance row
    const { rows } = await client.query(
      `SELECT current_balance 
       FROM balances 
       WHERE user_id = $1 AND currency_id = $2 
       FOR UPDATE`,
      [transactionData.userId, transactionData.assetId]
    );

    const current = new Big(rows?.[0]?.current_balance || "0");
    const closing = current.plus(transactionData.amount);

    // 🔹 Step 2: Insert main users_transaction
    await client.query(
      `INSERT INTO users_transactions 
        (user_id, coin_id, amount, opening, closing, order_id, type, remarks, description) 
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
      [
        transactionData.userId,
        transactionData.assetId,
        transactionData.amount.toString(),
        current.toString(),
        closing.toString(),
        transactionData.orderId,
        transactionData.type,
        transactionData.tradeSide,
        transactionData.description
      ]
    );

    // 🔹 Step 3: Optional transaction
    if (optionalTransactionData) {
      const { rows: optRows } = await client.query(
        `SELECT current_balance 
         FROM balances 
         WHERE user_id = $1 AND currency_id = $2 
         FOR UPDATE`,
        [optionalTransactionData.userId, optionalTransactionData.assetId]
      );

      const optCurrent = new Big(optRows?.[0]?.current_balance || "0");
      const optClosing = optCurrent.plus(optionalTransactionData.amount);

      await client.query(
        `INSERT INTO users_transactions 
          (user_id, coin_id, amount, opening, closing, order_id, type, remarks, description) 
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
        [
          optionalTransactionData.userId,
          optionalTransactionData.assetId,
          optionalTransactionData.amount.toString(),
          optCurrent.toString(),
          optClosing.toString(),
          optionalTransactionData.orderId,
          optionalTransactionData.type,
          optionalTransactionData.tradeSide,
          optionalTransactionData.description
        ]
      );
    }

    // 🔹 Step 4: Balance updates (ON CONFLICT for Postgres)
    const updateBalanceQuery = `
      INSERT INTO balances (user_id, currency_id, main_balance, current_balance, locked_balance)
      VALUES ($1,$2,$3,$4,$5)
      ON CONFLICT (user_id, currency_id) DO UPDATE SET
        main_balance   = balances.main_balance   + EXCLUDED.main_balance,
        current_balance = balances.current_balance + EXCLUDED.current_balance,
        locked_balance = balances.locked_balance + EXCLUDED.locked_balance
    `;

    // Balance 1
    await client.query(updateBalanceQuery, [
      balanceData1.userId,
      balanceData1.currencyId,
      balanceData1.mainBalanceChange.toString(),
      balanceData1.currentBalanceChange.toString(),
      balanceData1.lockedBalanceChange.toString()
    ]);

    // Balance 2
    await client.query(updateBalanceQuery, [
      balanceData2.userId,
      balanceData2.currencyId,
      balanceData2.mainBalanceChange.toString(),
      balanceData2.currentBalanceChange.toString(),
      balanceData2.lockedBalanceChange.toString()
    ]);

    // 🔹 Step 5: Commit
    await client.query("COMMIT");

    console.log(
      `[✅ COMMITTED] ${transactionData.tradeSide} ${transactionData.type} ${transactionData.amount} for ${transactionData.assetId}`
    );
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("❌ Transaction failed in updateTransactionAndBalances:", err);
    throw err;
  }
};









// ... (rest of the code remains the same)

 const Get_All_Universal_Data = async function (
  data,
  database_table_name,
  db="global"
) {
  return await new Promise((resolve, reject) => {
    const sql = `SELECT ${data} FROM ${database_table_name};`;
    const connection = (db === 'global') ? globalDb : shardDb;
    connection.query(sql, (err, result) => {
      if (err) throw err;
      resolve(result);
    });
  });
};

// ... (rest of the code remains the same)

const Get_Where_Universal_Data = async function (
  data,
  database_table_name,
  filterquery,
  db = "global"
) {
  const abkey = Object.keys(filterquery);
  const abvalue = Object.values(filterquery);

  // Build WHERE clause with $ placeholders
  const conditions = abkey.map((key, i) => `${key} = $${i + 1}`).join(" AND ");

  const sql = `SELECT ${data} FROM ${database_table_name} WHERE ${conditions}`;
  console.log("SQL Query:", sql, abvalue);

  const connection = db === "global" ? globalDb : shardDb;

  try {
    const result = await connection.query(sql, abvalue);
    return result.rows;
  } catch (err) {
    console.error("❌ Error in Get_Where_Universal_Data:", err);
    throw err;
  }
};


// ... (rest of the code remains the same)

const Update_Universal_Data = async function (
  database_table_name,
  updatedata,
  filterquery,
  db = "global"
) {
  const abkey = Object.keys(updatedata);
  const abvalue = Object.values(updatedata);

  const filterkey = Object.keys(filterquery);
  const filtervalue = Object.values(filterquery);

  // Build SET clause
  const setClause = abkey
    .map((key, i) => `${key} = $${i + 1}`)
    .join(", ");

  // Build WHERE clause (shift indexes for filters)
  const whereClause = filterkey
    .map((key, i) => `${key} = $${abkey.length + i + 1}`)
    .join(" AND ");

  const values = [...abvalue, ...filtervalue];

  const sql = `UPDATE ${database_table_name} SET ${setClause} WHERE ${whereClause}`;
  console.log("SQL Query:", sql, values);

  const connection = db === "global" ? globalDb : shardDb;

  try {
    const result = await connection.query(sql, values);
    console.log(`${result.rowCount} record(s) updated`);
    return result;
  } catch (err) {
    console.error("❌ Error in Update_Universal_Data:", err);
    throw err;
  }
};


module.exports = {updateBalances,updateTransactionAndBalances, Create_Universal_Data , Update_Universal_Data , Get_All_Universal_Data , Get_Where_Universal_Data, raw_query,updateTransaction };