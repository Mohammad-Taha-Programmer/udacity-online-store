import express, { Request, Response } from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import pool from "./database";
import cors from "cors";
import user_routes from "./handlers/users_handler";
import productRoutes from "./handlers/products_handler";
import orderRoutes from "./handlers/order_handler";

pool
  .connect()
  .then(() => {
    console.log("Connected To The Database!");
  })
  .catch((error) => {
    console.error("Error connecting to the database", error);
  });

const app: express.Application = express();
const address: string = "127.0.0.0:3000";
dotenv.config();
const port = process.env.PORT || 3000;
app.use(bodyParser.json());

app.use(cors());

app.get("/", function (_req: Request, res: Response) {
  res.send("Storefront API is running");
});

user_routes(app);
productRoutes(app);
orderRoutes(app);
app.listen(port, function () {
  console.log(`starting app on: ${address}`);
});

export default app;