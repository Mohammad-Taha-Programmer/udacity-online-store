import pool from "../database";
import { OrderProduct } from "./order_product_model";

export type Order = {
  id?: number;
  user_id: number;
  status: "active" | "complete";
  created_at?: Date;
};

export class OrderModel {
  async currentOrderByUser(user_id: number): Promise<Order> {
    const conn = await pool.connect();
    const sql = "SELECT * FROM orders WHERE user_id=($1) AND status='active'";
    const result = await conn.query(sql, [user_id]);
    conn.release();
    return result.rows[0];
  }

  async completedOrdersByUser(user_id: number): Promise<Order[]> {
    const conn = await pool.connect();
    const sql = "SELECT * FROM orders WHERE user_id=($1) AND status='complete'";
    const result = await conn.query(sql, [user_id]);
    conn.release();
    return result.rows;
  }

  async create(order: Order): Promise<Order> {
    const conn = await pool.connect();
    const sql =
      "INSERT INTO orders (user_id, status) VALUES($1, $2) RETURNING *";
    const result = await conn.query(sql, [order.user_id, order.status]);
    conn.release();
    return result.rows[0];
  }

  async addProduct(op: OrderProduct): Promise<OrderProduct> {
    const conn = await pool.connect();
    const sql =
      "INSERT INTO order_products (order_id, product_id, quantity) VALUES($1, $2, $3) RETURNING *";
    const result = await conn.query(sql, [
      op.order_id,
      op.product_id,
      op.quantity,
    ]);
    conn.release();
    return result.rows[0];
  }

  async complete(order_id: number): Promise<Order> {
    const conn = await pool.connect();
    const sql = "UPDATE orders SET status='complete' WHERE id=($1) RETURNING *";
    const result = await conn.query(sql, [order_id]);
    conn.release();
    return result.rows[0];
  }

  async delete(order_id: number): Promise<boolean> {
    const conn = await pool.connect();
    const sql = "DELETE FROM orders WHERE id=($1)";
    await conn.query(sql, [order_id]);
    conn.release();
    return true;
  }
}
