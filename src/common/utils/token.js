import jwt from "jsonwebtoken";
import { env } from "../../config/env.sercvice.js";
export const generateToken = (userId) => {
  const token = jwt.sign({ id: userId }, env.tokenPassword, {
    expiresIn: "7d",
  });
  return token;
};
