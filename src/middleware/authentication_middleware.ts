import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export const verifyAuthToken = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      throw new Error("No token provided");
    }
    const token = authHeader.split(" ")[1];
    jwt.verify(String(token), process.env.JWT_SECRET as string);
    next();
  } catch (err) {
    res.status(401).json({ error: "Invalid or missing token" });
    return;
  }
};
