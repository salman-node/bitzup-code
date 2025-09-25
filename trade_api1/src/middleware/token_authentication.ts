import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utility/utility.functions';
import { globalPrisma } from '../config/prisma_client';


export const verifyUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    console.log('in verify token...')
    const { authorization } = req.headers;
// console.log('Authorization Header:', authorization);  
    if (!authorization) {
      // throw new Error('You are not authorized');
      return res.status(400).json({ status: '3', message: 'You are not authorized' });
    } else if (!authorization.startsWith('Bearer ')) {
      // throw new Error('You are not authorized');
      return res.status(400).send({ status: '3', message: 'You are not authorized' });
    }
// console.log('Authorization Header2:', authorization);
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

    const authUser = { ...user } ;
    req.body.user = { user_id: authUser.user_id }
// console.log('Authenticated User:', req.body.user);
    next();
  } catch (err) {
    console.log(err);
    res.status(500).json({ status: '0', message: (err as Error).message });
  }
};

export const checkLogin = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { authorization } = req.headers;
    if (!authorization) {
      // throw new Error('You are not authorized');
      return res.status(400).json({ status: '3', message: 'You are not authorized' });
    }
 
    if (authorization) {
    
      if (!authorization.startsWith('Bearer ')) {
        // throw new Error('You are not authorized');
        return res.status(400).json({ status: '3', message: 'You are not authorized' });
      }
      const token = authorization.split(' ')[1];

      if (token === 'null' || token === '') {
        // throw new Error('Something went wrong Please try again!!');
        return res.status(400).json({ status: '3', message: 'You are not authorized' });
      }
      const payload: any = await verifyToken(token);
      if (!payload) {
        // throw new Error('You are not authorized');
              return res.status(200).json({ status: '0', message: 'Session expired, Please login again.' });
      }
      const user = await globalPrisma.users.findFirst({
        where: { email: payload.email },
      });
      const authUser = { ...user };
      delete authUser.password;
      req.body.user = authUser;
      req.body.login = 'True';
    } else {
      req.body.login = 'False';
    }
    next();
  } catch (err: any) {
    console.log(err);
    res.status(500).json({ status: '0', message: err.message });
  }
};

