import pool from '../config/db_connections';


export const Create_Universal_Data = async function (
    database_table_name: string,
    obJdata: object
  ): Promise<any> {
    const abkey = Object.keys(obJdata);
    const abvalue = Object.values(obJdata);
    const sql = `INSERT INTO ${database_table_name} (${abkey}) VALUES (${abvalue.map(() => '?').join(',')})`;
  
    try {
      const result = await pool.query(sql, abvalue);
      return result;
    } catch (err) {
      console.log(err);
      throw err;
    }
  };

export const get_pair_data = async function (
  pair_id: string,
  user_id: string
): Promise<any> {
  const sql = `
    SELECT 
      cp.id,
      cp.min_base_qty,
      cp.max_base_qty,
      cp.min_quote_qty,
      cp.max_quote_qty,
      cp.quantity_decimal AS qty_decimal,
      cp.price_decimal AS price_decimal,
      cp.trade_fee AS trade_fee,
      b1.current_balance AS base_asset_balance,
      b2.current_balance AS quote_asset_balance
    FROM 
      crypto_pair cp
    LEFT JOIN balances b1 
      ON cp.base_asset_id = b1.currency_id 
      AND b1.user_id = $1
    LEFT JOIN balances b2 
      ON cp.quote_asset_id = b2.currency_id 
      AND b2.user_id = $2
    WHERE 
      cp.id = $3;
  `;

  try {
    const result: any = await pool.query(sql, [user_id, user_id, pair_id]);
    return result.rows[0]; // in pg, results are in rows[]
  } catch (err) {
    console.error("❌ Error in get_pair_data:", err);
    throw err;
  }
};
