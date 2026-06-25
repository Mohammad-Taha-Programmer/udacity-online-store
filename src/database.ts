import dotenv from "dotenv";
import { Pool } from "pg";

dotenv.config();

const {
  DB_HOST,
  DB_PORT,
  DB_NAME,
  DB_USER,
  DB_PASSWORD,
  DB_NAME_TEST,
  NODE_ENV,
} = process.env;

let database = DB_NAME;
if (NODE_ENV === "test") {
  database = DB_NAME_TEST;
}

const pool = new Pool({
  host: DB_HOST,
  port: parseInt(DB_PORT || "5432"),
  database: database,
  user: DB_USER,
  password: DB_PASSWORD,
});

export default pool;
