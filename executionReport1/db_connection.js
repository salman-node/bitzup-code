const { Pool } = require('pg');
const dotenv = require('dotenv');
const { config } = require('./config/config');

dotenv.config();

// Global DB connection
const globalDb = new Pool({
  host: process.env.pghost || config.pghost,
  database: process.env.pgdatabaseglobal || config.pgdatabaseglobal,
  user: process.env.pguser || config.pguser,
  password: process.env.pgpassword || config.pgpassword,
  port: process.env.pgport || config.pgport || 5432,
connectionTimeoutMillis: 20000,   // wait max 30s for a connection
  idleTimeoutMillis: 10000,         // kill idle clients after 10s
  max: 50 
});

// Shard DB connection
const shardDb = new Pool({
  host: process.env.pghost || config.pghost,
  database: process.env.pgdatabaseshard || config.pgdatabaseshard,
  user: process.env.pguser || config.pguser,
  password: process.env.pgpassword || config.pgpassword,
  port: process.env.pgport || config.pgport || 5432,
connectionTimeoutMillis: 20000,   // wait max 30s for a connection
  idleTimeoutMillis: 10000,         // kill idle clients after 10s
  max: 50 
});

// Test connections
(async () => {
  try {
    const client1 = await globalDb.connect();
    console.log('Connected to Global DB');
    client1.release();

    const client2 = await shardDb.connect();
    console.log('Connected to Shard DB');
    client2.release();
  } catch (err) {
    console.error('Error connecting to PostgreSQL:', err);
  }
})();

module.exports = { globalDb, shardDb };
