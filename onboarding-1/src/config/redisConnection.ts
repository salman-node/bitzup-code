import { createClient } from 'redis';
import config from "../config/defaults";
import dotenv from 'dotenv';
dotenv.config();

export const redisClient = createClient({
  username: config.REDIS_USER,
  password: config.REDIS_AUTH,
  socket: {
    host: config.REDIS_HOST,
    port: config.REDIS_PORT,
    reconnectStrategy: (retries) => {
      console.warn(`♻️ Redis reconnect attempt #${retries}`);
      return Math.min(retries * 200, 2000); // backoff, max 2s
    },
    keepAlive: true // send TCP keepalive packets to avoid idle disconnect
  }
});

// Attach helpful event listeners
redisClient.on('connect', () => {
  console.log('✅ Connected to Redis');
});

redisClient.on('ready', () => {
  console.log('🚀 Redis client ready to use');
});

redisClient.on('error', (err) => {
  console.error('❌ Redis Client Error:', err);
});

redisClient.on('end', () => {
  console.warn('⚠️ Redis connection closed');
});

redisClient.on('reconnecting', () => {
  console.log('🔄 Reconnecting to Redis...');
});

// Connect wrapper
export const RedisConnection = async () => {
  try {
    if (!redisClient.isOpen) {
      await redisClient.connect();
    }
    return redisClient;
  } catch (error) {
    console.error('Error connecting to Redis:', error);
  }
};

// Safe disconnect wrapper
export const disconnectRedis = async () => {
  try {
    if (redisClient.isOpen) {
      await redisClient.quit();
      console.log('🔌 Disconnected from Redis');
    }
  } catch (error) {
    console.error('Error disconnecting from Redis:', error);
  }
};

// Getter for direct usage
export const getRedisClient = () => redisClient;
