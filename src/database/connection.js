import mongoose from "mongoose";
import { env } from "../config/env.sercvice.js";
export const databaseConnection = () => {
  mongoose
    .connect(env.databaseUrl)
    .then(() => console.log("database in running"))
    .catch((err) => console.log("error happend" + err));
};
