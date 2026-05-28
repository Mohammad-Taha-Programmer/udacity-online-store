import express, { Request, Response } from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import databaseConnectionClient from "./database";

databaseConnectionClient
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

app.get("/", function (req: Request, res: Response) {
  res.send("Hello World!");
});

app.listen(port, function () {
  console.log(`starting app on: ${address}`);
});
