import express from "express";
import { databaseConnection } from "./database/connection.js";
import { catchEroor, NotFoundException } from "./common/responce/error.js";
import authRouter from "./module/auth/auth.controller.js";
import bookRouter from "./module/books/booking.controller.js";
import { env } from "./config/env.sercvice.js";
export const bootstrap = () => {
  const app = express();
  databaseConnection();
  app.use(express.json());
  app.use(authRouter);
  app.use(bookRouter);
  app.use("/*ay7aga", (req, res) => {
    return NotFoundException({ message: "Page Not found" });
  });
  app.use(catchEroor);
  app.listen(env.port, () => console.log("server is running on port 3000"));
};
