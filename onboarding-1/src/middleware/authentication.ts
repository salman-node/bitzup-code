import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utility/utility.functions';
import { globalPrisma } from '../config/prisma.client';
import { IUserPartial } from '../types/models.types';

export const verifyUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { authorization } = req.headers;
// console.log('Authorization Header:', authorization);
    if (!authorization) {
      // throw new Error('You are not authorized');
      return res.status(400).json({ status: '3', message: 'You are not authorized' });
    } else if (!authorization.startsWith('Bearer ')) {
      // throw new Error('You are not authorized');
      return res.status(400).send({ status: '3', message: 'You are not authorized' });
    }

    const token = authorization.split(' ')[1];

    if (token === 'null' || token === '' || token === 'undefined') {
      // throw new Error('Something went wrong Please try again!!');
      return res.status(400).json({ status: '3', message: 'You are not authorized' });
    }
    let payload: any
    try {
      payload = await verifyToken(token);
    } catch (err) {
      console.log(err);
      return res.status(400).json({ status: '3', message: 'Session expired, Please login again.' });
    }

    const user = await globalPrisma.users.findFirst({
      where: { token_string: payload.token_string },
    });

    if (!user) {
      return res.status(400).json({ status: '3', message: 'You are not authorized' });
    }

    const authUser = { ...user } as IUserPartial;
    req.body.user = { user_id: authUser.user_id, secret_key:authUser.secret_key }
    // console.log('Authenticated User:', req.body.user);

    next();
  } catch (err) {
    console.log(err);
    res.status(500).json({ status: '0', message: (err as Error).message });
  }
};


