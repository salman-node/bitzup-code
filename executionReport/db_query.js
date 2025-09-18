const connection = require('./db_connection');

// ... (rest of the code remains the same)

const Create_Universal_Data = async function (database_table_name, obJdata) {
  const abkey = Object.keys(obJdata);
  const abvalue = Object.values(obJdata);
  const sql = `INSERT INTO ${database_table_name} (${abkey.join(",")}) VALUES (${abvalue.map(() => "?").join(",")})`;

  return new Promise((resolve, reject) => {
    connection.query(sql, abvalue, (err, result) => {
      if (err) {
        console.error("Error in Create_Universal_Data:", err);
        return reject(err);
      }
      resolve(result);
    });
  });
};


const raw_query = async function (query, values) {
  try {
    return await new Promise((resolve, reject) => {
      connection.connect((err) => {
        if (err) throw err;
        connection.query(query, values, (err, result) => {
          if (err) throw err;
          resolve(result);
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

// const updateBalances = async function(baseData, quoteData) {
//   try {
//     await new Promise((resolve, reject) => {
//       connection.beginTransaction((err) => {
//         if (err) {
//           return reject(err);
//         }

//         // Update or insert for the first object (base asset)
//         connection.query(
//           `UPDATE balances 
//            SET main_balance = main_balance + ?, 
//                current_balance = current_balance + ?, 
//                locked_balance = locked_balance + ? 
//            WHERE user_id = ? AND currency_id = ?`,
//           [baseData.mainBalanceChange, baseData.currentBalanceChange, baseData.lockedBalanceChange, baseData.userId, baseData.currencyId],
//           (err, updateResult1) => {
//             if (err) {
//               return connection.rollback(() => reject(err));
//             }

//             if (updateResult1.affectedRows === 0) {
//               console.log("No rows updated for base asset, inserting new row.");
//               // Insert if no rows were updated
//                connection.query(
//                 `INSERT INTO balances 
//                  (user_id, currency_id, main_balance, current_balance) 
//                  VALUES (?, ?, ?, ?)`,
//                 [baseData.userId, baseData.currencyId, baseData.mainBalanceChange, baseData.currentBalanceChange],
//                 (err) => {
//                   if (err) {
//                     return connection.rollback(() => reject(err));
//                   }
                   
//                   // Update or insert for the second object (quote asset)
//                   connection.query(
//                     `UPDATE balances 
//                      SET main_balance = main_balance + ?, 
//                          current_balance = current_balance + ?, 
//                          locked_balance = locked_balance + ? 
//                      WHERE user_id = ? AND currency_id = ?`,
//                     [quoteData.mainBalanceChange, quoteData.currentBalanceChange, quoteData.lockedBalanceChange, quoteData.userId, quoteData.currencyId],
//                     (err, updateResult2) => {
//                       if (err) {
//                         return connection.rollback(() => reject(err));
//                       }

//                       if (updateResult2.affectedRows === 0) {
//                         console.log("No rows updated for quote asset, inserting new row.2");
//                         // Insert if no rows were updated
//                         connection.query(
//                           `INSERT INTO balances 
//                            (user_id, currency_id, main_balance, current_balance) 
//                            VALUES (?, ?, ?, ?)`,
//                           [quoteData.userId, quoteData.currencyId, quoteData.mainBalanceChange, quoteData.currentBalanceChange],
//                           (err) => {
//                             if (err) {
//                               return connection.rollback(() => reject(err));
//                             }

//                             // Commit the transaction
//                             connection.commit((err) => {
//                               if (err) {
//                                 return connection.rollback(() => reject(err));
//                               }
//                               return resolve(); // Resolve the promise after commit
//                             });
//                           }
//                         );
//                       } else {
//                         // Commit the transaction if no insert needed for quote asset
//                         connection.commit((err) => {
//                           if (err) {
//                             return connection.rollback(() => reject(err));
//                           }
//                          return  resolve(); // Resolve the promise after commit
//                         });
//                       }
//                     }
//                   );
//                 }
//               );
//             } else {
//               // Proceed to quote asset update if no insert needed for base asset
//               connection.query(
//                 `UPDATE balances 
//                  SET main_balance = main_balance + ?, 
//                      current_balance = current_balance + ?, 
//                      locked_balance = locked_balance + ? 
//                  WHERE user_id = ? AND currency_id = ?`,
//                 [quoteData.mainBalanceChange, quoteData.currentBalanceChange, quoteData.lockedBalanceChange, quoteData.userId, quoteData.currencyId],
//                 (err, updateResult2) => {
//                   if (err) {
//                     return connection.rollback(() => reject(err));
//                   }

//                   if (updateResult2.affectedRows === 0) {
//                     console.log("No rows updated for quote asset, inserting new row.3");
//                     // Insert if no rows were updated
//                     connection.query(
//                       `INSERT INTO balances 
//                        (user_id, currency_id, main_balance, current_balance) 
//                        VALUES (?, ?, ?, ?)`,
//                       [quoteData.userId, quoteData.currencyId, quoteData.mainBalanceChange, quoteData.currentBalanceChange],
//                       (err) => {
//                         if (err) {
//                           return connection.rollback(() => reject(err));
//                         }

//                         // Commit the transaction
//                         connection.commit((err) => {
//                           if (err) {
//                             return connection.rollback(() => reject(err));
//                           }
//                           return resolve(); // Resolve the promise after commit
//                         });
//                       }
//                     );
//                   } else {
//                     // Commit the transaction if no insert needed for quote asset
//                     connection.commit((err) => {
//                       if (err) {
//                         return connection.rollback(() => reject(err));
//                       }
//                       console.log("Transaction committed successfully.1");
//                       return  resolve(); // Resolve the promise after commit
//                     });
//                   }
//                 }
//               );
//             }
//           }
//         );
//       });
//     });
//   } catch (err) {
//     console.error("Transaction failed in updateBalances:", err);
//     throw err; // Propagate the error
//   }
// };

const updateBalances = async function(baseData, quoteData) {
  try {
    await new Promise((resolve, reject) => {
      connection.beginTransaction((err) => {
        if (err) return reject(err);

        const baseQuery = `
          INSERT INTO balances (user_id, currency_id, main_balance, current_balance, locked_balance)
          VALUES (?, ?, ?, ?, ?)
          ON DUPLICATE KEY UPDATE
            main_balance = main_balance + VALUES(main_balance),
            current_balance = current_balance + VALUES(current_balance),
            locked_balance = locked_balance + VALUES(locked_balance)
        `;

        connection.query(baseQuery, [
          baseData.userId,
          baseData.currencyId,
          baseData.mainBalanceChange,
          baseData.currentBalanceChange,
          baseData.lockedBalanceChange
        ], (err) => {
          if (err) return connection.rollback(() => reject(err));

          connection.query(baseQuery, [
            quoteData.userId,
            quoteData.currencyId,
            quoteData.mainBalanceChange,
            quoteData.currentBalanceChange,
            quoteData.lockedBalanceChange
          ], (err) => {
            if (err) return connection.rollback(() => reject(err));

            connection.commit((err) => {
              if (err) return connection.rollback(() => reject(err));
              return resolve();
            });
          });
        });
      });
    });
  } catch (err) {
    console.error("Transaction failed in updateBalances:", err);
    throw err;
  }
};

const updateTransaction = function ({
  userId,
  assetId,
  amount,
  orderId,
  pairId,
  tradeSide,
  type
}) {
  return new Promise((resolve, reject) => {
    connection.beginTransaction((err) => {
      if (err) return reject(err);

      // Step 1: Lock row with FOR UPDATE
      connection.execute(
        `SELECT current_balance FROM balances WHERE user_id = ? AND currency_id = ? FOR UPDATE`,
        [userId, assetId],
        (err, results) => {
          if (err) return connection.rollback(() => reject(err));

          const Big = require("big.js");
          const current = new Big(results?.[0]?.current_balance || "0");
          let closing = Big(0);

          if (type === "Cr") {
            closing = current.plus(amount);
          } else if (type === "Dr") {
            closing = current.minus(amount);
          } else {
            return connection.rollback(() => reject(new Error("Invalid type: must be 'Cr' or 'Dr'")));
          }

          // Step 2: Insert into users_transactions
          connection.execute(
            `INSERT INTO users_transactions 
             (user_id, coin_id, amount, opening, closing, order_id, type, remarks, description) 
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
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
            ],
            (err) => {
              if (err) return connection.rollback(() => reject(err));

              // Step 3: Commit the transaction
              connection.commit((err) => {
                if (err) return connection.rollback(() => reject(err));

                console.log(`[✅ COMMITTED] ${tradeSide} ${type} ${amount.toString()} for ${assetId}`);
                resolve();
              });
            }
          );
        }
      );
    });
  });
};

const Big = require("big.js");

const updateTransactionAndBalances = async function (
  transactionData,
  balanceData1,
  balanceData2,
  optionalTransactionData = null
) {
  return new Promise((resolve, reject) => {
    connection.beginTransaction((err) => {
      if (err) return reject(err);

      // Step 1: Lock primary transaction balance row
      connection.execute(
        `SELECT current_balance FROM balances WHERE user_id = ? AND currency_id = ? FOR UPDATE`,
        [transactionData.userId, transactionData.assetId],
        (err, results) => {
          if (err) return connection.rollback(() => reject(err));

          const current = new Big(results?.[0]?.current_balance || "0");
          const closing = current.plus(transactionData.amount);

          // Step 2: Insert first users_transactions
          connection.execute(
            `INSERT INTO users_transactions 
              (user_id, coin_id, amount, opening, closing, order_id, type, remarks, description) 
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
              transactionData.userId,
              transactionData.assetId,
              transactionData.amount.toString(),
              current.toString(),
              closing.toString(),
              transactionData.orderId,
              transactionData.type,
              transactionData.tradeSide,
              transactionData.description,
            ],
            (err) => {
              if (err) return connection.rollback(() => reject(err));

              // Step 3: Optional transaction before balances
              const insertOptionalTransaction = (callback) => {
                if (!optionalTransactionData) return callback();

                connection.execute(
                  `SELECT current_balance FROM balances WHERE user_id = ? AND currency_id = ? FOR UPDATE`,
                  [
                    optionalTransactionData.userId,
                    optionalTransactionData.assetId,
                  ],
                  (err, results) => {
                    if (err) return connection.rollback(() => reject(err));

                    const optCurrent = new Big(
                      results?.[0]?.current_balance || "0"
                    );
                    const optClosing = optCurrent.plus(
                      optionalTransactionData.amount
                    );

                    connection.execute(
                      `INSERT INTO users_transactions 
                        (user_id, coin_id, amount, opening, closing, order_id, type, remarks, description) 
                        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                      [
                        optionalTransactionData.userId,
                        optionalTransactionData.assetId,
                        optionalTransactionData.amount.toString(),
                        optCurrent.toString(),
                        optClosing.toString(),
                        optionalTransactionData.orderId,
                        optionalTransactionData.type,
                        optionalTransactionData.tradeSide,
                        optionalTransactionData.description,
                      ],
                      (err) => {
                        if (err) return connection.rollback(() => reject(err));
                        callback();
                      }
                    );
                  }
                );
              };

              // Step 4: Balance updates after all user transactions
              insertOptionalTransaction(() => {
                const updateBalanceQuery = `
                  INSERT INTO balances (user_id, currency_id, main_balance, current_balance, locked_balance)
                  VALUES (?, ?, ?, ?, ?)
                  ON DUPLICATE KEY UPDATE
                    main_balance = main_balance + VALUES(main_balance),
                    current_balance = current_balance + VALUES(current_balance),
                    locked_balance = locked_balance + VALUES(locked_balance)
                `;

                // Update balance 1
                connection.query(
                  updateBalanceQuery,
                  [
                    balanceData1.userId,
                    balanceData1.currencyId,
                    balanceData1.mainBalanceChange.toString(),
                    balanceData1.currentBalanceChange.toString(),
                    balanceData1.lockedBalanceChange.toString(),
                  ],
                  (err) => {
                    if (err) return connection.rollback(() => reject(err));

                    // Update balance 2
                    connection.query(
                      updateBalanceQuery,
                      [
                        balanceData2.userId,
                        balanceData2.currencyId,
                        balanceData2.mainBalanceChange.toString(),
                        balanceData2.currentBalanceChange.toString(),
                        balanceData2.lockedBalanceChange.toString(),
                      ],
                      (err) => {
                        if (err)
                          return connection.rollback(() => reject(err));

                        // Step 5: Final commit
                        connection.commit((err) => {
                          if (err)
                            return connection.rollback(() => reject(err));
                          console.log(
                            `[✅ COMMITTED] ${transactionData.tradeSide} ${transactionData.type} ${transactionData.amount} for ${transactionData.assetId}`
                          );
                          resolve();
                        });
                      }
                    );
                  }
                );
              });
            }
          );
        }
      );
    });
  });
};








// ... (rest of the code remains the same)

 const Get_All_Universal_Data = async function (
  data,
  database_table_name
) {
  return await new Promise((resolve, reject) => {
    const sql = `SELECT ${data} FROM ${database_table_name};`;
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
  filterquery
) {
  return await new Promise((resolve, reject) => {
    const abkey = Object.keys(filterquery);
    const abvalue = Object.values(filterquery);
    const abkeydata = abkey.join("=? and ") + "=?";

    const sql = `SELECT ${data} FROM ${database_table_name} WHERE ${abkeydata}`;
    connection.query(sql, abvalue, (err, result) => {
      if (err) throw err;
      resolve(result);
    });
  });
};

// ... (rest of the code remains the same)

const Update_Universal_Data = async function (
  database_table_name,
  updatedata,
  filterquery
) {
  return await new Promise((resolve, reject) => {
    const abkey = Object.keys(updatedata);
    const abvalue = Object.values(updatedata);
    const abkeydata = abkey.join("= ? , ") + "= ? ";

    const filterkey = Object.keys(filterquery);
    const filtervalue = Object.values(filterquery);
    const filterkeydata = filterkey.join("= ? AND ") + " = ?";

    const result = Object.entries(filterquery);
    const rdata = result.join(" and ");
    const sdata = rdata.split(",");
    const equaldata = sdata.join(" = ");
    const values = [...abvalue, ...filtervalue];

    connection.connect((err) => {
      if (err) throw err;
      const sql = `UPDATE ${database_table_name} SET ${abkeydata} WHERE ${filterkeydata}`;
      connection.query(sql, values, (err, result) => {
        if (err) throw err;
        console.log(result.affectedRows + " record(s) updated");
        resolve(result);
      });
    });
  });
};

module.exports = {updateBalances,updateTransactionAndBalances, Create_Universal_Data , Update_Universal_Data , Get_All_Universal_Data , Get_Where_Universal_Data, raw_query,updateTransaction };