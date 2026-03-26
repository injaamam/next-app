import { Pool } from "pg";

const pool = new Pool({
  host: process.env.PGHOST,
  database: process.env.PGDATABASE,
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  port: Number(process.env.PGPORT || 5432),
  ssl: { rejectUnauthorized: false },
});

export async function getDbTime() {
  const result = await pool.query("SELECT NOW() AS now");
  return result.rows[0]?.now;
}
