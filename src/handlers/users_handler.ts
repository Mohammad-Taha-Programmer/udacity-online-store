import express, { Request, Response } from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { UserModel, User } from "../models/users_model";
import { verifyAuthToken } from "../middleware/authentication_middleware";

dotenv.config();

const userModel = new UserModel();

const index = async (_req: Request, res: Response) => {
  try {
    const users = await userModel.index();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

const show = async (req: Request, res: Response) => {
  try {
    const user = await userModel.show(Number(req.params.id));
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

const create = async (req: Request, res: Response) => {
  try {
    const user: User = {
      first_name: req.body.first_name,
      last_name: req.body.last_name,
      password: req.body.password,
    };
    const newUser = await userModel.create(user);
    const token = jwt.sign(
      {
        user: {
          id: newUser.id,
          first_name: newUser.first_name,
          last_name: newUser.last_name,
        },
      },
      process.env.JWT_SECRET as string,
    );
    res.json({ user: newUser, token });
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

const update = async (req: Request, res: Response) => {
  try {
    const user: User = {
      first_name: req.body.first_name,
      last_name: req.body.last_name,
      password: req.body.password,
    };
    const updated = await userModel.update(Number(req.params.id), user);
    if (!updated) return res.status(404).json({ error: "User not found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

const destroy = async (req: Request, res: Response) => {
  try {
    await userModel.delete(Number(req.params.id));
    res.json({ message: "User deleted" });
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

const login = async (req: Request, res: Response) => {
  try {
    const { first_name, last_name, password } = req.body;
    const user = await userModel.authenticate(first_name, last_name, password);
    if (!user) return res.status(401).json({ error: "Invalid credentials" });
    const token = jwt.sign(
      {
        user: {
          id: user.id,
          first_name: user.first_name,
          last_name: user.last_name,
        },
      },
      process.env.JWT_SECRET as string,
    );
    res.json({ token });
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

const userRoutes = (app: express.Application) => {
  app.get("/users", verifyAuthToken, index);
  app.get("/users/:id", verifyAuthToken, show);
  app.post("/users", create);
  app.put("/users/:id", verifyAuthToken, update);
  app.delete("/users/:id", verifyAuthToken, destroy);
  app.post("/auth/login", login);
};

export default userRoutes;
