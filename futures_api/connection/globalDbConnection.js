import pkg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pkg;

// Example: use DATABASE_URL_GLOBAL
const pool = new Pool({
  connectionString: process.env.DATABASE_URL_GLOBAL,
});

pool.connect()
  .then(() => console.log("Connected to  Global PostgreSQL"))
  .catch(err => console.error("DB connection error:", err));

// Export pool
export default pool;
