import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

console.log('Database Host:', process.env.pghost);
console.log('Database Name:', process.env.pgdatabaseglobal);
console.log('Database User:', process.env.pguser);
console.log('Database Port:', process.env.pgport);


// Create a pool (better than single connection for Postgres)
const pool = new Pool({
  host: process.env.pghost ,
  database: process.env.pgdatabaseglobal ,
  user: process.env.pguser,
  password: process.env.pgpassword ,
  port: process.env.pgport ? parseInt(process.env.pgport) : 5432,
  connectionTimeoutMillis: 20000
});

// Test connection
pool.connect()
  .then(client => {
    console.log("✅ Connected to PostgreSQL");
    client.release();
  })
  .catch(err => {
    console.error("❌ PostgreSQL connection error:", err.message);
  });

export default pool;
