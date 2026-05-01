import pg from "pg";

const { Pool } = pg;

export const pool = new Pool({
  host: process.env.DB_HOST ?? "localhost",
  port: Number(process.env.DB_PORT ?? 5433),
  user: process.env.DB_USER ?? "training",
  password: process.env.DB_PASSWORD ?? "training",
  database: process.env.DB_NAME ?? "assignments_db",
});
