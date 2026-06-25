import express, { Request, Response } from "express";
import { ProductModel, Product } from "../models/products_model";
import { verifyAuthToken } from "../middleware/authentication_middleware";

const productModel = new ProductModel();

const index = async (_req: Request, res: Response) => {
  try {
    const products = await productModel.index();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

const show = async (req: Request, res: Response) => {
  try {
    const product = await productModel.show(Number(req.params.id));
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

const create = async (req: Request, res: Response) => {
  try {
    const product: Product = {
      name: req.body.name,
      price: req.body.price,
      category: req.body.category,
    };
    const newProduct = await productModel.create(product);
    res.json(newProduct);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

const update = async (req: Request, res: Response) => {
  try {
    const product: Product = {
      name: req.body.name,
      price: req.body.price,
      category: req.body.category,
    };
    const updated = await productModel.update(Number(req.params.id), product);
    if (!updated) return res.status(404).json({ error: "Product not found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

const destroy = async (req: Request, res: Response) => {
  try {
    await productModel.delete(Number(req.params.id));
    res.json({ message: "Product deleted" });
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

const productRoutes = (app: express.Application) => {
  app.get("/products", index);
  app.get("/products/:id", show);
  app.post("/products", verifyAuthToken, create);
  app.put("/products/:id", verifyAuthToken, update);
  app.delete("/products/:id", verifyAuthToken, destroy);
};

export default productRoutes;
