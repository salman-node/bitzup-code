// const { insert } = require("@nodejscart/mysql-query-builder");
// import { response } from express;
import { OkPacket } from 'mysql2';
import connection from '../config/db_connection';


export const Create_Universal_Data = async function (
  database_table_name: string,
  obJdata: object
): Promise<any> {
  const abkey = Object.keys(obJdata);
  const abvalue = Object.values(obJdata);
  const sql = `INSERT INTO ${database_table_name} (${abkey}) VALUES (${abvalue.map(() => '?').join(',')})`;

  try {
    const result = await connection.query(sql, abvalue);
    return result;
  } catch (err) {
    console.log(err);
    throw err;
  }
};




interface FilterQuery {
  [key: string]: string | number;
}

interface UpdateData {
  [key: string]: string | number;
}

export const Get_All_Universal_Data = async function (
  data: string,
  database_table_name: string
): Promise<any> {
  return await new Promise((resolve) => {
    const sql = `SELECT ${data} FROM ${database_table_name};`;
    connection.query(sql, (err, result) => {
      if (err) throw err;
      resolve(result);
    });
  });
};

export const Get_Where_Universal_Data = async function (
  data: string,
  database_table_name: string,
  filterquery: FilterQuery
): Promise<any> {
  return await new Promise((resolve) => {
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

export const Update_Universal_Data = async function (
  database_table_name: string,
  updatedata: UpdateData,
  filterquery: FilterQuery
): Promise<any> {
  return await new Promise((resolve) => {
    const abkey = Object.keys(updatedata);
    const abvalue = Object.values(updatedata);
    const abkeydata = abkey.join("= ? , ") + "= ? ";

    const filterkey = Object.keys(filterquery);
    const filtervalue = Object.values(filterquery);
    const filterkeydata = filterkey.join("= ? AND ") + " = ?";

    const values = [...abvalue, ...filtervalue];

    connection.connect((err) => {
      if (err) throw err;
      const sql = `UPDATE ${database_table_name} SET ${abkeydata} WHERE ${filterkeydata}`;
      connection.query(sql, values, (err, result:OkPacket) => {
        if (err) throw err;
        console.log(result.affectedRows + " record(s) updated");
        resolve(result);
      });
    });
  });
};