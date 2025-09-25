import { createClient } from 'redis';
import dotenv from 'dotenv';
dotenv.config();

export const redisClient = createClient({
  username: process.env.REDIS_USER,
  password: process.env.REDIS_AUTH,
  socket: {
    host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT,
    // Enable automatic reconnect with backoff
    reconnectStrategy: (retries) => {
      console.log(`Redis reconnect attempt #${retries}`);
      return Math.min(retries * 100, 2000); // backoff up to 2s
    },
    keepAlive: 10000 // keep connection alive even if idle
  }
});

// Attach listeners for debugging
redisClient.on('error', (err) => {
  console.error('Redis Client Error:', err);
});

redisClient.on('connect', () => {
  console.log('✅ Connected to Redis');
});

redisClient.on('reconnecting', () => {
  console.log('♻️ Reconnecting to Redis...');
});

redisClient.on('end', () => {
  console.warn('❌ Redis connection closed');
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

// Safe disconnect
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

// Getter
export const getRedisClient = () => redisClient;
