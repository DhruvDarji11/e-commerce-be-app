import { Pool } from "pg";

export const pool = new Pool({
  host: "localhost",

  user: "postgres",

  password: "password",

  database: "ecommerce_db",

  port: 5432,
});
