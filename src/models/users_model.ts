import pool from "../database";
import bcrypt from "bcrypt";
import dotenv from "dotenv";

dotenv.config();

export type User = {
  id?: number;
  first_name: string;
  last_name: string;
  password: string;
  created_at?: Date;
};

const { BCRYPT_PEPPER, SALT_ROUNDS } = process.env;

export class UserModel {
  async index(): Promise<User[]> {
    const conn = await pool.connect();
    const sql = "SELECT id, first_name, last_name, created_at FROM users";
    const result = await conn.query(sql);
    conn.release();
    return result.rows;
  }

  async show(id: number): Promise<User> {
    const conn = await pool.connect();
    const sql =
      "SELECT id, first_name, last_name, created_at FROM users WHERE id=($1)";
    const result = await conn.query(sql, [id]);
    conn.release();
    return result.rows[0];
  }

  async create(u: User): Promise<User> {
    const conn = await pool.connect();
    const hash = bcrypt.hashSync(
      u.password + BCRYPT_PEPPER,
      parseInt(SALT_ROUNDS || "10"),
    );
    const sql =
      "INSERT INTO users (first_name, last_name, password) VALUES($1, $2, $3) RETURNING id, first_name, last_name, created_at";
    const result = await conn.query(sql, [u.first_name, u.last_name, hash]);
    conn.release();
    return result.rows[0];
  }

  async update(id: number, u: User): Promise<User> {
    const conn = await pool.connect();
    let sql = "UPDATE users SET first_name=($1), last_name=($2)";
    const params = [u.first_name, u.last_name];
    if (u.password) {
      const hash = bcrypt.hashSync(
        u.password + BCRYPT_PEPPER,
        parseInt(SALT_ROUNDS || "10"),
      );
      sql += ", password=($3)";
      params.push(hash);
    }
    sql +=
      " WHERE id=($" +
      (params.length + 1) +
      ") RETURNING id, first_name, last_name, created_at";
    params.push(String(id));
    const result = await conn.query(sql, params);
    conn.release();
    return result.rows[0];
  }

  async delete(id: number): Promise<boolean> {
    const conn = await pool.connect();
    const sql = "DELETE FROM users WHERE id=($1)";
    await conn.query(sql, [id]);
    conn.release();
    return true;
  }

  async authenticate(
    first_name: string,
    last_name: string,
    password: string,
  ): Promise<User | null> {
    const conn = await pool.connect();
    const sql = "SELECT * FROM users WHERE first_name=($1) AND last_name=($2)";
    const result = await conn.query(sql, [first_name, last_name]);
    conn.release();
    if (result.rows.length) {
      const user = result.rows[0];
      if (bcrypt.compareSync(password + BCRYPT_PEPPER, user.password)) {
        return user;
      }
    }
    return null;
  }
}