import express, { Request, Response } from "express";
import { OrderModel, Order } from "../models/orders_model";
import { verifyAuthToken } from "../middleware/authentication_middleware";
import { OrderProduct } from "../models/order_product_model";

const orderModel = new OrderModel();

const currentOrder = async (req: Request, res: Response) => {
  try {
    const order = await orderModel.currentOrderByUser(
      Number(req.params.user_id),
    );
    if (!order) return res.status(404).json({ error: "No active order found" });
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

const completedOrders = async (req: Request, res: Response) => {
  try {
    const orders = await orderModel.completedOrdersByUser(
      Number(req.params.user_id),
    );
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

const createOrder = async (req: Request, res: Response) => {
  try {
    const order: Order = {
      user_id: req.body.user_id,
      status: "active",
    };
    const newOrder = await orderModel.create(order);
    res.json(newOrder);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

const addProductToOrder = async (req: Request, res: Response) => {
  try {
    const op: OrderProduct = {
      order_id: Number(req.params.id),
      product_id: req.body.product_id,
      quantity: req.body.quantity,
    };
    const result = await orderModel.addProduct(op);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

const completeOrder = async (req: Request, res: Response) => {
  try {
    const order = await orderModel.complete(Number(req.params.id));
    if (!order) return res.status(404).json({ error: "Order not found" });
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

const cancelOrder = async (req: Request, res: Response) => {
  try {
    await orderModel.delete(Number(req.params.id));
    res.json({ message: "Order cancelled" });
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

const orderRoutes = (app: express.Application) => {
  app.get("/orders/current/:user_id", verifyAuthToken, currentOrder);
  app.get("/orders/complete/:user_id", verifyAuthToken, completedOrders);
  app.post("/orders", verifyAuthToken, createOrder);
  app.post("/orders/:id/products", verifyAuthToken, addProductToOrder);
  app.put("/orders/:id/complete", verifyAuthToken, completeOrder);
  app.delete("/orders/:id", verifyAuthToken, cancelOrder);
};

export default orderRoutes;
