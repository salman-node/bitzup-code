import rateLimit ,{ipKeyGenerator  }from 'express-rate-limit';
import RedisStore from 'rate-limit-redis';
import config from '../config/defaults';
// import { verifyToken } from '../utility/utility.functions';
import jwt from 'jsonwebtoken';
import { redisClient } from '../config/redisConnection';
import { Request, Response } from 'express';

redisClient.connect().then(() => {
    console.log('Connected to Redis');
}).catch((error) => {
    console.error('Error connecting to Redis:', error);
});

const createRateLimiter = (maxRequests: number, windowMs: number) => {
    return rateLimit({
        windowMs,
        max: maxRequests,
        standardHeaders: true,
        legacyHeaders: false,
        store: new RedisStore({
            sendCommand: (...args: string[]) =>
                redisClient.sendCommand(args) as unknown as Promise<any>,
            prefix: 'ratelimit:',
        }),
        keyGenerator: (req: Request): string => {
            try {
                const token = req.headers.authorization?.split(' ')[1];
                const ip = (req.headers['x-real-ip'] as string) || req.ip as string;

                if (token) {
                    const payload: any = jwt.verify(token, config.jwtsecret);
                    if (payload?.token_string && typeof payload.token_string === 'string') {
                        return `user:${payload.token_string}`;
                    }
                }
                 const ipKey = ipKeyGenerator(ip);
                //  console.log(`Rate limit key generated: ${ipKey} , method: ${req.method}, path: ${req.originalUrl}`);
                return `ip:${ipKey}`;
            } catch (err) {
                // In case token is invalid or verify fails, fallback to IP
                return `ip:${(req.headers['x-real-ip'] as string) || req.ip}`;
            }
        },
        handler: (req: Request, res: Response) => {
            const apiPath = req.originalUrl;
            const method = req.method;
            console.error(`🚫 Rate limit exceeded on ${method} ${apiPath}`);
            return res.status(200).json({
                status: '0',
                status_code: 200,
                message: 'Too many requests. Please try again later.',
            });
        },
    });
};

export const globalLimiter = createRateLimiter(200, 60 * 1000);      // 200 requests per minute
export const onboardingLimiter = createRateLimiter(30, 60 * 1000);    // 30 requests per minute  
export const priceTickerLimiter = createRateLimiter(500, 60 * 1000); // 60 requests per minute
// export const delete2faLimiter = createRateLimiter(10,24*60*60*1000);
export const loginLimiter = createRateLimiter(15,30*60*1000)  // 6 requests per 30 min

