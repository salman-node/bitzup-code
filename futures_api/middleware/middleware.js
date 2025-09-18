import { verifyToken } from "../utils/utils.js";
import pool from "../connection/dbConnection.js";

export const verifyUser = async (req, res, next) => {
  try {
    const { authorization } = req.headers;

    if (!authorization) {
      return res.status(400).json({ status: '3', message: 'You are not authorized' });
    } else if (!authorization.startsWith('Bearer ')) {
      return res.status(400).send({ status: '3', message: 'You are not authorized' });
    }

    const token = authorization.split(' ')[1];

    if (token === 'null' || token === '' || token === 'undefined') {
      return res.status(400).json({ status: '3', message: 'You are not authorized' });
    }

    let payload;
    try {
      payload = await verifyToken(token);
    } catch (err) {
      console.error(err);
      return res.status(400).json({ status: '3', message: 'Session expired, Please login again.' });
    }

    const userQuery = `SELECT user_id FROM user WHERE token_string = ?`;
    const userResult = await pool.query(userQuery, [payload.token_string]);

    if (userResult.length === 0) {
      return res.status(400).json({ status: '3', message: 'You are not authorized' });
    }

    req.user = {
      user_id: userResult[0].user_id,
    };

    next();
  } catch (err) {
    console.error(err);
    res.status(500).json({ status: '0', message: err.message });
  }
};