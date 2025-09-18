import { createClient } from 'redis';
import dotenv from 'dotenv';
dotenv.config();

export const redisClient = createClient({
    username: process.env.REDIS_USER,
    password: process.env.REDIS_AUTH,
    socket: {
        host: process.env.REDIS_HOST,
        port: process.env.REDIS_PORT
    }
  });
  
export const RedisConnection = async () => {
    try {
        return await redisClient.connect();
    } catch (error) {
        console.error('Error connecting to Redis:', error);
    }
}
export const disconnectRedis = async () => {
    try {
        await redisClient.quit();
        console.log('Disconnected from Redis');
    } catch (error) {
        console.error('Error disconnecting from Redis:', error);
    }
}
export const getRedisClient = () => {
    return redisClient;
}

