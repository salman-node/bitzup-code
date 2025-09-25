import pkg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pkg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL_SHARD,
});

pool.connect()
  .then(() => console.log("Connected to Shard PostgreSQL"))
  .catch(err => console.error("DB connection error:", err));

// Export pool
export default pool;
