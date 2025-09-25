import jwt from 'jsonwebtoken';
import config from '../config/defaults';
import { JwtPayload } from 'jsonwebtoken';
const dotenv = require('dotenv');;
import axios from 'axios';

dotenv.config();


/*----- Verify token -----*/
export const verifyToken = async (token: string): Promise<JwtPayload> => {
  if (!config.jwtsecret) {
    throw new Error('JWT secret is not defined in the configuration.');
  }

  return new Promise((resolve, reject) => {
    jwt.verify(token, config.jwtsecret as string, (err, decoded) => {
      if (err) {
        if (err.name === 'TokenExpiredError') {
          return false;
        } else if (err.name === 'JsonWebTokenError') {
          return reject(new Error('Invalid token signature.'));
        } else {
          return reject(err);
        }
      }

      if (typeof decoded === 'string' || !decoded) {
        return reject(new Error('Invalid token payload.'));
      }

      return resolve(decoded as JwtPayload);
    });
  });
};

export async function getIplocation(ip: string) {
  try {
    const response = await axios.get(`http://ip-api.com/json/${ip}`);
    const data = response.data;
    if (data.status === 'success') {
      return  `${data.city}, ${data.regionName}, ${data.country}`;
    } else {
      return  'Unknown';
    }
  } catch (err:any) {
    console.error('Failed to fetch location from IP:', err.message);
    return  'Unknown';
  }
}
