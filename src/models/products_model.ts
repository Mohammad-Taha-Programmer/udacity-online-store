import pool from "../database";

export type Product = {
  id?: number;
  name: string;
  price: number;
  category?: string;
  created_at?: Date;
};

export class ProductModel {
  async index(): Promise<Product[]> {
    const conn = await pool.connect();
    const sql = "SELECT * FROM products";
    const result = await conn.query(sql);
    conn.release();
    return result.rows;
  }

  async show(id: number): Promise<Product> {
    const conn = await pool.connect();
    const sql = "SELECT * FROM products WHERE id=($1)";
    const result = await conn.query(sql, [id]);
    conn.release();
    return result.rows[0];
  }

  async create(p: Product): Promise<Product> {
    const conn = await pool.connect();
    const sql =
      "INSERT INTO products (name, price, category) VALUES($1, $2, $3) RETURNING *";
    const result = await conn.query(sql, [p.name, p.price, p.category]);
    conn.release();
    return result.rows[0];
  }

  async update(id: number, p: Product): Promise<Product> {
    const conn = await pool.connect();
    const sql =
      "UPDATE products SET name=($1), price=($2), category=($3) WHERE id=($4) RETURNING *";
    const result = await conn.query(sql, [p.name, p.price, p.category, id]);
    conn.release();
    return result.rows[0];
  }

  async delete(id: number): Promise<boolean> {
    const conn = await pool.connect();
    const sql = "DELETE FROM products WHERE id=($1)";
    await conn.query(sql, [id]);
    conn.release();
    return true;
  }
}
